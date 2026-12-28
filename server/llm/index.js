import { createAnthropicProvider } from './anthropic.js'
import { createMockProvider } from './mock.js'

// Возвращает null, если ассистент не настроен, — тогда чат сообщает о недоступности
export function createProvider(config) {
  if (config.provider === 'mock') {
    return config.isProduction ? null : createMockProvider({ delayMs: 25 })
  }
  if (config.provider === 'anthropic' && config.apiKey) return createAnthropicProvider(config)
  return null
}
