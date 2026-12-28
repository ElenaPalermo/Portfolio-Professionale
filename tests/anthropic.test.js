// Провайдер Claude против локальной имитации API: настоящая модель не вызывается
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { after, before, test } from 'node:test'
import { createAnthropicProvider } from '../server/llm/anthropic.js'

let server
let lastRequest
let mode = 'ok'

const sse = (type, data) => `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`

before(async () => {
  server = createServer(async (req, res) => {
    let body = ''
    for await (const chunk of req) body += chunk
    lastRequest = { url: req.url, auth: req.headers.authorization, body: JSON.parse(body) }

    if (mode === '429' || mode === '401') {
      res.writeHead(Number(mode), { 'content-type': 'application/json', 'retry-after': '0' })
      return res.end(JSON.stringify({ type: 'error', error: { type: 'x', message: 'private detail' } }))
    }
    res.writeHead(200, { 'content-type': 'text/event-stream' })
    res.write(sse('message_start', { message: { id: 'm', type: 'message', role: 'assistant', model: 'claude-haiku-5-5', content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } } }))
    res.write(sse('content_block_start', { index: 0, content_block: { type: 'text', text: '' } }))
    for (const text of ['Hello ', 'world']) {
      res.write(sse('content_block_delta', { index: 0, delta: { type: 'text_delta', text } }))
    }
    res.write(sse('content_block_stop', { index: 0 }))
    res.write(sse('message_delta', { delta: { stop_reason: mode === 'refusal' ? 'refusal' : 'end_turn', stop_sequence: null }, usage: { output_tokens: 2 } }))
    res.end(sse('message_stop', {}))
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${server.address().port}`
})

after(() => {
  delete process.env.ANTHROPIC_BASE_URL
  server.close()
})

async function collect() {
  const provider = createAnthropicProvider({ apiKey: 'test-key', model: 'claude-haiku-5-5', effort: 'low', timeoutMs: 5000 })
  let text = ''
  for await (const chunk of provider.stream({ system: 'S', messages: [{ role: 'user', content: 'Hi' }], maxTokens: 600 })) {
    text += chunk
  }
  return text
}

test('параметры запроса и разбор потока', async () => {
  mode = 'ok'
  assert.equal(await collect(), 'Hello world')
  assert.equal(lastRequest.url, '/v1/messages')
  assert.equal(lastRequest.auth, 'Bearer test-key')
  const { body } = lastRequest
  assert.equal(body.model, 'claude-haiku-5-5')
  assert.equal(body.max_tokens, 600)
  assert.equal(body.stream, true)
  assert.deepEqual(body.thinking, { type: 'disabled' })
  assert.deepEqual(body.output_config, { effort: 'low' })
  assert.ok(!('temperature' in body))
})

test('отказ модели и ошибки API превращаются в безопасные коды', async () => {
  for (const [value, code] of [['refusal', 'refused'], ['429', 'busy'], ['401', 'unavailable']]) {
    mode = value
    await assert.rejects(collect(), (error) => error.code === code && !error.message.includes('private'))
  }
})
