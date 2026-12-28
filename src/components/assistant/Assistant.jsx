import { lazy, Suspense, useRef, useState } from 'react'
import { FaWandMagicSparkles } from 'react-icons/fa6'
import { useLanguage } from '../../context/languages.js'
import styles from './Assistant.module.css'

// Код чата скачивается только после первого открытия
const ChatWindow = lazy(() => import('./ChatWindow.jsx'))

/** Плавающая кнопка «Ask Elena AI» и (по требованию) окно чата. */
function Assistant() {
  const { assistant } = useLanguage().content
  const [isOpen, setIsOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  // Смена session пересоздаёт окно чата и тем самым очищает диалог
  const [session, setSession] = useState(0)
  const launcherRef = useRef(null)

  function toggle() {
    setIsLoaded(true)
    setIsOpen((wasOpen) => !wasOpen)
  }

  function hide() {
    setIsOpen(false)
    launcherRef.current?.focus()
  }

  function close() {
    hide()
    setIsLoaded(false)
    setSession((value) => value + 1)
  }

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className={styles.launcher}
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={assistant.button}
      >
        <FaWandMagicSparkles aria-hidden="true" />
        <span className={styles.label}>{assistant.button}</span>
      </button>

      {isLoaded && (
        <Suspense fallback={null}>
          <ChatWindow key={session} isOpen={isOpen} onMinimize={hide} onClose={close} />
        </Suspense>
      )}
    </>
  )
}

export default Assistant
