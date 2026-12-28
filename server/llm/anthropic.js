// LLM Provider для Claude. Другой провайдер = другой файл с тем же методом
// stream({ system, messages, maxTokens, signal }) → асинхронный поток строк.
import Anthropic from '@anthropic-ai/sdk'

export class ProviderError extends Error {
  constructor(code) {
    super(code)
    this.code = code
  }
}

export function createAnthropicProvider({ apiKey, model, effort, timeoutMs }) {
  const client = new Anthropic({ apiKey, timeout: timeoutMs, maxRetries: 1 })

  return {
    async *stream({ system, messages, maxTokens, signal }) {
      const params = {
        model,
        max_tokens: maxTokens,
        system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
        messages,
      }
      // Короткие ответы чата не требуют «размышлений», а они расходуют max_tokens.
      // temperature не отправляется: Claude Haiku 5.5 отклоняет такой запрос.
      if (model === 'claude-haiku-5-5') {
        params.thinking = { type: 'disabled' }
        params.output_config = { effort }
      }

      try {
        const stream = client.messages.stream(params, { signal })
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            yield event.delta.text
          }
        }
        const message = await stream.finalMessage()
        if (message.stop_reason === 'refusal') throw new ProviderError('refused')
      } catch (error) {
        if (error instanceof ProviderError) throw error
        if (error instanceof Anthropic.RateLimitError) throw new ProviderError('busy')
        // Наружу уходит только код, подробности API не показываем
        console.error('LLM request failed:', error.constructor.name, error.status ?? '')
        throw new ProviderError('unavailable')
      }
    },
  }
}
