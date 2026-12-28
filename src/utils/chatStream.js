// Читает ответ /api/chat: по одному JSON-событию в строке
export async function readEvents(response, onEvent) {
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  for (;;) {
    const { done, value } = await reader.read()
    buffer += decoder.decode(value, { stream: !done })
    const lines = buffer.split('\n')
    buffer = lines.pop()
    lines.filter(Boolean).forEach((line) => onEvent(JSON.parse(line)))
    if (done) return
  }
}
