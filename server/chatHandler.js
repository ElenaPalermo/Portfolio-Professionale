// Backend API: всё, что касается HTTP — проверки, лимиты, таймаут, поток ответа.
// Тексты сообщений нигде не сохраняются и не пишутся в лог.
import { createHash } from 'node:crypto'
import { createChatService } from './chatService.js'
import { readConfig } from './config.js'
import { createKnowledgeProvider } from './knowledge/provider.js'
import { createRetrievalService } from './knowledge/retrieval.js'
import { createProvider } from './llm/index.js'
import { checkLimits, createMemoryStore, createUpstashStore } from './rateLimit.js'
import { LIMITS, RequestError, validateChatRequest } from './validation.js'

const HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }

function json(body, status = 200) {
  return Response.json(body, { status, headers: HEADERS })
}

// IP не хранится: в счётчиках лежит только его хеш.
// На Vercel эти заголовки выставляет сама платформа.
function clientId(request) {
  const ip =
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'local'
  return createHash('sha256').update(ip).digest('hex').slice(0, 24)
}

// Запросы принимаются только со страниц самого сайта
function isAllowedOrigin(request, config) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  if (config.allowedOrigins.includes(origin)) return true
  try {
    return new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

async function readBody(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    throw new RequestError('invalid_request', 415)
  }
  let text = ''
  const decoder = new TextDecoder()
  for await (const chunk of request.body ?? []) {
    text += decoder.decode(chunk, { stream: true })
    if (text.length > LIMITS.bodyBytes) throw new RequestError('too_long', 413)
  }
  try {
    return JSON.parse(text)
  } catch {
    throw new RequestError('invalid_request')
  }
}

export function createChatHandler({ env = process.env, provider, store } = {}) {
  const config = readConfig(env)
  const llm = provider ?? createProvider(config)
  const hasSharedStore = Boolean(config.upstashUrl && config.upstashToken)
  const counters =
    store ??
    (hasSharedStore
      ? createUpstashStore({ url: config.upstashUrl, token: config.upstashToken })
      : createMemoryStore())
  // На serverless без общего счётчика лимиты ненадёжны — ассистент выключен,
  // пока это не разрешено явно
  const limitsReady =
    Boolean(store) || hasSharedStore || !config.isServerless || config.allowMemoryLimits
  const available = config.enabled && Boolean(llm) && limitsReady

  const service = llm
    ? createChatService({
        provider: llm,
        retrieval: createRetrievalService(createKnowledgeProvider()),
        config,
      })
    : null

  const active = new Set()
  const cache = new Map() // ответы только на заранее известные вопросы
  const CACHEABLE = new Set([
    "What are Elena's technical skills?",
    'Explore her AI projects.',
    'Tell me about her professional background.',
    'What technologies does Elena work with?',
    'Is Elena available for remote work?',
    'How can I contact Elena?',
  ])

  return async function handle(request) {
    if (request.method === 'GET') {
      return json({
        available,
        limits: { message: LIMITS.message, jobDescription: LIMITS.jobDescription },
      })
    }
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405)

    try {
      if (!isAllowedOrigin(request, config)) return json({ error: 'forbidden' }, 403)
      if (!available) return json({ error: 'unavailable' }, 503)

      const input = validateChatRequest(await readBody(request))
      const client = clientId(request)

      const question = input.messages.at(-1).content
      const cacheKey =
        input.mode === 'chat' && input.messages.length === 1 && CACHEABLE.has(question)
          ? `${input.lang}:${question}`
          : null

      if (active.has(client)) return json({ error: 'busy' }, 429)
      if (active.size >= config.maxConcurrent) return json({ error: 'busy' }, 429)
      active.add(client)

      let cached
      try {
        cached = cacheKey && cache.get(cacheKey)
        if (cached && cached.expires < Date.now()) cached = null
        if (!cached) {
          const limited = await checkLimits(counters, config, client)
          if (limited) {
            active.delete(client)
            return json({ error: limited }, 429)
          }
        }
      } catch (error) {
        active.delete(client)
        console.error('Rate limit check failed:', error.message)
        return json({ error: 'unavailable' }, 503)
      }

      const abort = new AbortController()
      const timer = setTimeout(() => abort.abort('timeout'), config.timeoutMs)
      request.signal?.addEventListener('abort', () => abort.abort(), { once: true })
      const finish = () => {
        clearTimeout(timer)
        active.delete(client)
      }

      const encoder = new TextEncoder()
      const body = new ReadableStream({
        async start(controller) {
          // Одна строка — одно событие в формате JSON
          const send = (event) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`))
          try {
            if (cached) {
              cached.events.forEach(send)
            } else {
              const events = []
              for await (const event of service.reply(input, abort.signal)) {
                events.push(event)
                send(event)
              }
              if (abort.signal.aborted) throw new Error('aborted')
              if (cacheKey) cache.set(cacheKey, { events, expires: Date.now() + 6 * 3600_000 })
            }
          } catch (error) {
            const code = error.message === 'blocked_output' ? 'refused' : error.code
            try {
              send({ type: 'error', code: code ?? 'unavailable' })
            } catch {
              // посетитель уже отключился
            }
          } finally {
            finish()
            try {
              controller.close()
            } catch {
              // поток уже закрыт
            }
          }
        },
        cancel() {
          abort.abort()
          finish()
        },
      })

      return new Response(body, {
        headers: { ...HEADERS, 'Content-Type': 'application/x-ndjson; charset=utf-8' },
      })
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.code }, error.status)
      console.error('Chat request failed:', error.constructor.name)
      return json({ error: 'unavailable' }, 500)
    }
  }
}
