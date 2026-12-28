import { parseInline, parseMarkdown } from '../../utils/markdown.js'
import { getExternalLinkProps } from '../../utils/links.js'

// Ссылкой становится только адрес из списка сервера или якорь на этой странице
function Inline({ text, allowedUrls, onNavigate }) {
  return parseInline(text).map((part, index) => {
    if (part.type === 'code') return <code key={index}>{part.text}</code>
    if (part.type === 'bold') return <strong key={index}>{part.text}</strong>
    if (part.type === 'italic') return <em key={index}>{part.text}</em>
    if (part.type === 'link' && (allowedUrls.includes(part.url) || /^#[a-z]+$/.test(part.url))) {
      return (
        <a
          key={index}
          href={part.url}
          onClick={part.url.startsWith('#') ? onNavigate : undefined}
          {...getExternalLinkProps(part.url)}
        >
          {part.text}
        </a>
      )
    }
    return part.text
  })
}

/** Безопасный вывод Markdown: только элементы React, без innerHTML. */
function Markdown({ source, allowedUrls = [], onNavigate }) {
  const props = { allowedUrls, onNavigate }

  return parseMarkdown(source).map((block, index) => {
    if (block.type === 'code') {
      return (
        <pre key={index}>
          <code>{block.text}</code>
        </pre>
      )
    }
    if (block.type === 'heading') {
      return (
        <h3 key={index}>
          <Inline text={block.text} {...props} />
        </h3>
      )
    }
    if (block.type === 'ul' || block.type === 'ol') {
      const List = block.type
      return (
        <List key={index}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} {...props} />
            </li>
          ))}
        </List>
      )
    }
    return (
      <p key={index}>
        <Inline text={block.text} {...props} />
      </p>
    )
  })
}

export default Markdown
