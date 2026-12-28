export const LIMITS = {
  bodyBytes: 64_000,
  message: 1000,
  jobDescription: 8000,
  historyMessages: 10,
  historyItem: 2000,
  historyTotal: 12_000,
}

export class RequestError extends Error {
  constructor(code, status = 400) {
    super(code)
    this.code = code
    this.status = status
  }
}

// Проверяет тело запроса и возвращает только нужные поля, обрезав историю
export function validateChatRequest(body) {
  const { messages, mode = 'chat', lang = 'en' } = body ?? {}

  if (!['chat', 'job'].includes(mode)) throw new RequestError('invalid_request')
  if (!['en', 'it'].includes(lang)) throw new RequestError('invalid_request')
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
    throw new RequestError('invalid_request')
  }
  for (const message of messages) {
    if (!['user', 'assistant'].includes(message?.role) || typeof message.content !== 'string') {
      throw new RequestError('invalid_request')
    }
  }

  const last = messages.at(-1)
  const content = last.content.trim()
  if (last.role !== 'user' || !content) throw new RequestError('invalid_request')
  if (content.length > (mode === 'job' ? LIMITS.jobDescription : LIMITS.message)) {
    throw new RequestError('too_long', 413)
  }

  const history = []
  let total = 0
  for (const message of messages.slice(0, -1).reverse()) {
    const text = message.content.slice(0, LIMITS.historyItem)
    total += text.length
    if (history.length >= LIMITS.historyMessages || total > LIMITS.historyTotal) break
    if (text.trim()) history.unshift({ role: message.role, content: text })
  }
  // Диалог для модели должен начинаться с сообщения пользователя
  while (history[0]?.role === 'assistant') history.shift()

  return { messages: [...history, { role: 'user', content }], mode, lang }
}
