import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaMinus, FaPaperPlane, FaPenToSquare, FaStop, FaWandMagicSparkles, FaXmark } from 'react-icons/fa6'
import { useLanguage } from '../../context/languages.js'
import ChatMessage from './ChatMessage.jsx'
import { useChat } from './useChat.js'
import styles from './ChatWindow.module.css'

const MOBILE = '(max-width: 767px)'

function ChatWindow({ isOpen, onMinimize, onClose }) {
  const { language, content } = useLanguage()
  const texts = content.assistant
  const { messages, isBusy, status, send, retry, stop, clear } = useChat(language)
  const [draft, setDraft] = useState('')
  const [isJobMode, setIsJobMode] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE).matches)
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const logRef = useRef(null)
  // Прокручиваем за новым текстом, только пока пользователь внизу
  const stickToBottom = useRef(true)

  const limit = isJobMode ? 8000 : 1000
  const isUnavailable = status === 'unavailable'
  // До начала диалога кнопка вакансии стоит среди подсказок, потом — над полем ввода
  const isStart = messages.length === 0 && !isJobMode

  // Фокус остаётся внутри окна, даже когда поле ввода отключено (иначе не сработает Escape)
  useEffect(() => {
    if (!isOpen) return
    const input = inputRef.current
    ;(input.disabled ? logRef.current : input).focus()
  }, [isOpen, isUnavailable])

  useEffect(() => {
    const query = window.matchMedia(MOBILE)
    const update = () => setIsMobile(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Мобильная клавиатура: высота панели равна видимой части экрана
  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    function update() {
      dialogRef.current?.style.setProperty('--visible-height', `${viewport.height}px`)
    }
    update()
    viewport.addEventListener('resize', update)
    return () => viewport.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    const log = logRef.current
    if (log && stickToBottom.current) log.scrollTop = messages.length ? log.scrollHeight : 0
  }, [messages])

  // Поле ввода растёт вместе с текстом (максимум задан в CSS)
  useLayoutEffect(() => {
    const input = inputRef.current
    input.style.height = 'auto'
    input.style.height = `${input.scrollHeight + 2}px`
  }, [draft, isOpen])

  function toggleJobMode() {
    setIsJobMode(!isJobMode)
    inputRef.current.focus()
  }

  const jobButton = (
    <button type="button" className={styles.chip} aria-pressed={isJobMode} onClick={toggleJobMode}>
      {isJobMode ? texts.jobCancel : texts.jobButton}
    </button>
  )

  function handleScroll() {
    const log = logRef.current
    stickToBottom.current = log.scrollHeight - log.scrollTop - log.clientHeight < 60
  }

  function submit(text, mode) {
    if (!text.trim() || isBusy) return
    stickToBottom.current = true
    send(text, mode)
    setDraft('')
    setIsJobMode(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit(draft, isJobMode ? 'job' : 'chat')
    }
  }

  function handleDialogKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onMinimize()
    }
    // На телефоне окно закрывает всю страницу — фокус не должен уходить за него
    if (event.key === 'Tab' && isMobile) {
      const items = [...dialogRef.current.querySelectorAll('a[href], button, textarea, summary')].filter(
        (el) => !el.disabled && el.getClientRects().length,
      )
      const edge = event.shiftKey ? items[0] : items.at(-1)
      if (document.activeElement === edge) {
        event.preventDefault()
        ;(event.shiftKey ? items.at(-1) : items[0]).focus()
      }
    }
  }

  // Переход к разделу сайта: на телефоне сворачиваем окно, чтобы было видно
  function handleNavigate() {
    if (isMobile) onMinimize()
  }

  function newChat() {
    clear()
    setDraft('')
    setIsJobMode(false)
    inputRef.current.focus()
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={isMobile}
      aria-labelledby="assistant-title"
      className={isOpen ? `${styles.window} ${styles.open}` : styles.window}
      onKeyDown={handleDialogKeyDown}
    >
      <header className={styles.header}>
        <FaWandMagicSparkles className={styles.logo} aria-hidden="true" />
        <div className={styles.heading}>
          <h2 id="assistant-title">{texts.name}</h2>
          <p>{texts.subtitle}</p>
          <p className={styles.status} data-status={status} role="status">
            {texts.status[status]}
          </p>
        </div>
        <button
          type="button"
          className={styles.iconButton}
          onClick={newChat}
          aria-label={texts.newChat}
          title={texts.newChat}
        >
          <FaPenToSquare aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.iconButton}
          onClick={onMinimize}
          aria-label={texts.minimize}
          title={texts.minimize}
        >
          <FaMinus aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.iconButton}
          onClick={onClose}
          aria-label={texts.close}
          title={texts.close}
        >
          <FaXmark aria-hidden="true" />
        </button>
      </header>

      <div ref={logRef} className={styles.log} onScroll={handleScroll} tabIndex={-1}>
        <ul className={styles.messages} role="list">
          <li className={styles.assistantMessage}>
            {texts.greeting.split('\n\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </li>

          {messages.map((message, index) => {
            const isLast = index === messages.length - 1
            return (
              <ChatMessage
                key={message.id}
                message={message}
                texts={texts}
                isStreaming={isBusy && isLast}
                canRetry={isLast && !isBusy}
                onRetry={retry}
                onNavigate={handleNavigate}
              />
            )
          })}
        </ul>

        {isUnavailable && messages.length === 0 && (
          <div className={styles.unavailable}>
            <p>{texts.errors.unavailable}</p>
            <div className={styles.chips}>
              {content.profile.cvUrl && (
                <a className={styles.chip} href={content.profile.cvUrl} download>
                  {texts.actions.download_cv}
                </a>
              )}
              <a className={styles.chip} href="#contact" onClick={handleNavigate}>
                {texts.actions.contact}
              </a>
            </div>
          </div>
        )}

        {!isUnavailable && isStart && (
          <div className={styles.chips}>
            {jobButton}
            {texts.suggestions.map((question) => (
              <button
                key={question}
                type="button"
                className={styles.chip}
                onClick={() => submit(question, 'chat')}
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.composer}>
        {!isUnavailable && !isStart && (
          <div className={styles.jobBar}>
            {isJobMode && <span>{texts.jobHint}</span>}
            {jobButton}
          </div>
        )}

        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault()
            submit(draft, isJobMode ? 'job' : 'chat')
          }}
        >
          <textarea
            ref={inputRef}
            rows="1"
            value={draft}
            maxLength={limit}
            disabled={isUnavailable}
            aria-label={texts.inputLabel}
            placeholder={isJobMode ? texts.jobPlaceholder : texts.placeholder}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
          />
          {isBusy ? (
            <button type="button" className={styles.send} onClick={stop} aria-label={texts.stop}>
              <FaStop aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className={styles.send}
              disabled={!draft.trim() || isUnavailable}
              aria-label={texts.send}
            >
              <FaPaperPlane aria-hidden="true" />
            </button>
          )}
        </form>

        <p className={styles.fine}>{texts.notice}</p>
        <details className={styles.fine}>
          <summary>{texts.privacyTitle}</summary>
          <p>{texts.privacy}</p>
        </details>
        <p className={styles.fine}>{texts.footer}</p>
      </div>
    </div>
  )
}

export default ChatWindow
