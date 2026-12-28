import { createChatHandler } from '../server/chatHandler.js'
import { createMockProvider } from '../server/llm/mock.js'
import { createMemoryStore } from '../server/rateLimit.js'

export function setup({ env = {}, provider = createMockProvider({ reply: 'Hello' }) } = {}) {
  const handle = createChatHandler({ env, provider, store: createMemoryStore() })
  return { handle, provider }
}

export function post(body, headers = {}) {
  return new Request('http://site.test/api/chat', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin: 'http://site.test',
      host: 'site.test',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

export const ask = (content, extra = {}) => ({ messages: [{ role: 'user', content }], ...extra })

export async function events(response) {
  return (await response.text()).trim().split('\n').map(JSON.parse)
}

export const answerText = (list) =>
  list
    .filter((event) => event.type === 'delta')
    .map((event) => event.text)
    .join('')
