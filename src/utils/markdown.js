// Маленький разбор Markdown в обычные объекты. HTML из ответа модели никогда
// не выполняется: компонент Markdown выводит всё как текст через React.

const INLINE =
  /(`[^`\n]+`)|\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])|\*([^*\n]+)\*/g

export function parseInline(text) {
  const parts = []
  let last = 0

  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) parts.push({ type: 'text', text: text.slice(last, match.index) })
    const [whole, code, bold, label, url, bare, italic] = match
    if (code) parts.push({ type: 'code', text: code.slice(1, -1) })
    else if (bold) parts.push({ type: 'bold', text: bold })
    else if (label) parts.push({ type: 'link', text: label, url })
    else if (bare) parts.push({ type: 'link', text: bare, url: bare })
    else parts.push({ type: 'italic', text: italic })
    last = match.index + whole.length
  }
  if (last < text.length) parts.push({ type: 'text', text: text.slice(last) })
  return parts
}

export function parseMarkdown(source) {
  const blocks = []
  const lines = source.split('\n')

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith('```')) {
      const code = []
      while (++i < lines.length && !lines[i].startsWith('```')) code.push(lines[i])
      blocks.push({ type: 'code', text: code.join('\n') })
      continue
    }

    const heading = line.match(/^#{1,6}\s+(.*)/)
    const bullet = line.match(/^\s*[-*]\s+(.*)/)
    const numbered = line.match(/^\s*\d+[.)]\s+(.*)/)
    const previous = blocks.at(-1)

    if (heading) {
      blocks.push({ type: 'heading', text: heading[1] })
    } else if (bullet || numbered) {
      const type = bullet ? 'ul' : 'ol'
      if (previous?.type === type && previous.open) previous.items.push((bullet || numbered)[1])
      else blocks.push({ type, items: [(bullet || numbered)[1]], open: true })
    } else if (!line.trim()) {
      if (previous) previous.open = false
    } else if (previous?.type === 'paragraph' && previous.open) {
      previous.text += `\n${line}`
    } else {
      blocks.push({ type: 'paragraph', text: line, open: true })
    }
  }
  return blocks
}
