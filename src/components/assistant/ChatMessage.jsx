import { useState } from 'react'
import { FaCheck, FaCopy, FaRotateRight } from 'react-icons/fa6'
import { getExternalLinkProps } from '../../utils/links.js'
import Markdown from './Markdown.jsx'
import styles from './ChatWindow.module.css'

function actionLabel(action, labels) {
  const template = labels[action.id] ?? labels[action.id.startsWith('demo_') ? 'demo' : 'repo']
  return template.replace('{name}', action.name ?? '')
}

// Адрес кнопки уже проверен сервером, здесь — повторная защита на клиенте
const isSafeUrl = (url) => /^(#[a-z]+|\/cv\/[\w-]+\.pdf|https:\/\/.+)$/.test(url)

function ChatMessage({ message, texts, isStreaming, canRetry, onRetry, onNavigate }) {
  const [isCopied, setIsCopied] = useState(false)

  if (message.role === 'user') {
    return (
      <li className={styles.userMessage}>
        <span className="visually-hidden">{texts.you}: </span>
        {message.content}
      </li>
    )
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message.content)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch {
      // буфер обмена может быть запрещён браузером
    }
  }

  return (
    <li className={styles.assistantMessage}>
      <span className="visually-hidden">{texts.name}: </span>

      {message.content && (
        <Markdown
          source={message.content}
          allowedUrls={message.allowedUrls}
          onNavigate={onNavigate}
        />
      )}

      {isStreaming && !message.content && (
        <span className={styles.typing}>
          <span className="visually-hidden">{texts.typing}</span>
          <i />
          <i />
          <i />
        </span>
      )}

      {message.stopped && <p className={styles.note}>{texts.stopped}</p>}

      {message.error && (
        <div role="alert">
          <p>{texts.errors[message.error] ?? texts.errors.unavailable}</p>
          {canRetry && (
            <button type="button" className={styles.chip} onClick={onRetry}>
              <FaRotateRight aria-hidden="true" /> {texts.retry}
            </button>
          )}
        </div>
      )}

      {!isStreaming && message.actions?.length > 0 && (
        <div className={styles.chips}>
          {message.actions
            .filter((action) => isSafeUrl(action.url))
            .map((action) => (
              <a
                key={action.id}
                href={action.url}
                className={styles.chip}
                onClick={action.url.startsWith('#') ? onNavigate : undefined}
                download={action.id === 'download_cv' ? true : undefined}
                {...getExternalLinkProps(action.url)}
              >
                {actionLabel(action, texts.actions)}
              </a>
            ))}
        </div>
      )}

      {!isStreaming && message.content && (
        <button
          type="button"
          className={styles.copy}
          onClick={copy}
          aria-label={isCopied ? texts.copied : texts.copy}
          title={isCopied ? texts.copied : texts.copy}
        >
          {isCopied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
        </button>
      )}
    </li>
  )
}

export default ChatMessage
