// Тестовый провайдер: не обращается к сети и ничего не стоит.
// Только для локальной разработки и тестов, в production отключён.
export function createMockProvider({ reply, delayMs = 0 } = {}) {
  const calls = []

  return {
    calls,
    async *stream(request) {
      calls.push(request)
      const text =
        reply ??
        `**Test mode (no AI model).** You asked: ${request.messages.at(-1).content.slice(0, 80)}\n\n- item one\n- item two\n\n[GitHub](https://github.com/ElenaPalermo)\n<<actions: view_projects,download_cv>>`
      for (let i = 0; i < text.length; i += 12) {
        if (request.signal?.aborted) return
        if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs))
        yield text.slice(i, i + 12)
      }
    },
  }
}
