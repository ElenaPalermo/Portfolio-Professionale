import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createOutputFilter } from '../server/actions.js'
import { createKnowledgeProvider } from '../server/knowledge/provider.js'
import { buildMessages } from '../server/promptBuilder.js'
import { createUpstashStore } from '../server/rateLimit.js'
import { validateChatRequest } from '../server/validation.js'
import { assistant as en } from '../src/data/en/assistant.js'
import { assistant as it } from '../src/data/it/index.js'
import { readEvents } from '../src/utils/chatStream.js'
import { parseInline, parseMarkdown } from '../src/utils/markdown.js'

test('история обрезается и начинается с сообщения пользователя', () => {
  const messages = Array.from({ length: 31 }, (_, i) => ({
    role: i % 2 ? 'assistant' : 'user',
    content: 'y'.repeat(3000),
  }))
  const { messages: kept } = validateChatRequest({ messages: [...messages.slice(0, 30), { role: 'user', content: 'q' }] })
  assert.ok(kept.length <= 11)
  assert.equal(kept[0].role, 'user')
  assert.ok(kept.every((m) => m.content.length <= 2000))
})

test('разбор вакансии: в запросе задан язык ответа', () => {
  const content = (lang) => buildMessages([{ role: 'user', content: 'Cerchiamo' }], 'job', lang)[0].content
  const italian = content('it').split('<job_description>\n')[0]
  assert.match(italian, /in Italian/)
  assert.match(italian, /Panoramica del ruolo/)
  assert.doesNotMatch(italian, /Role Overview/)
  assert.match(content('en').split('<job_description>\n')[0], /job description is written in/)
})

test('таблица технологий: проекты берутся из их списков', () => {
  const index = createKnowledgeProvider()
    .getDocuments()
    .find((doc) => doc.id === 'technology_index').content
  const portfolio = (name) => name.startsWith('Professional Portfolio')

  assert.ok(index.React.some(portfolio))
  assert.ok(!index.Docker.some(portfolio))
  assert.ok(index.Docker.length >= 2)
  // один проект с сайта и из GitHub не повторяется под двумя названиями
  assert.equal(index.FastAPI.filter((name) => name.startsWith('Casa Sole')).length, 1)
})

test('фильтр не пропускает маркер, разрезанный на куски', () => {
  const filter = createOutputFilter()
  const reply = `${'a'.repeat(80)}\n<<actions: contact>>`
  let out = ''
  for (const char of reply) out += filter.push(char)
  out += filter.end()
  assert.equal(out, 'a'.repeat(80))
  assert.deepEqual(filter.ids, ['contact'])
})

test('HTML из ответа модели остаётся обычным текстом', () => {
  const [block] = parseMarkdown('<img src=x onerror=alert(1)> <script>bad()</script>')
  assert.equal(block.type, 'paragraph')
  assert.deepEqual(parseInline(block.text).map((p) => p.type), ['text'])
})

test('Markdown: заголовки, списки, код, ссылки', () => {
  const blocks = parseMarkdown('### Title\n\n- **a**\n- b\n\n```\n<b>\n```\n1. x')
  assert.deepEqual(blocks.map((b) => b.type), ['heading', 'ul', 'code', 'ol'])
  assert.equal(blocks[1].items.length, 2)
  const links = parseInline('[x](javascript:alert(1)) see https://github.com/ElenaPalermo.')
  assert.equal(links.filter((p) => p.type === 'link').at(-1).url, 'https://github.com/ElenaPalermo')
})

test('события читаются, даже если строка разорвана между кусками', async () => {
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    start(controller) {
      for (const part of ['{"type":"delta","te', 'xt":"Ciao è"}\n{"type":"done"}\n']) {
        controller.enqueue(encoder.encode(part))
      }
      controller.close()
    },
  })
  const got = []
  await readEvents(new Response(stream), (event) => got.push(event))
  assert.equal(got[0].text, 'Ciao è')
  assert.equal(got[1].type, 'done')
})

test('общий счётчик Upstash: INCR + EXPIRE одним запросом', async () => {
  let sent
  const store = createUpstashStore({
    url: 'https://x.upstash.io',
    token: 't',
    fetchImpl: async (url, options) => {
      sent = { url, body: JSON.parse(options.body) }
      return Response.json([{ result: 7 }, { result: 1 }])
    },
  })
  assert.equal(await store.increment('k', 60), 7)
  assert.equal(sent.url, 'https://x.upstash.io/pipeline')
  assert.deepEqual(sent.body[1], ['EXPIRE', 'k', 60, 'NX'])
})

test('EN и IT тексты чата имеют одинаковые ключи', () => {
  const keys = (object) => Object.entries(object).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v) ? keys(v).map((x) => `${k}.${x}`) : [k])
  assert.deepEqual(keys(it), keys(en))
  assert.equal(it.suggestions.length, en.suggestions.length)
})
