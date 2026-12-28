import { useEffect, useRef, useState } from 'react'
import { readEvents } from '../../utils/chatStream.js'

/**
 * Состояние диалога. Хранится только в памяти вкладки.
 * Сообщение: { id, role, content, mode, error?, stopped?, actions?, allowedUrls? }
 */
export function useChat(lang) {
  const [messages, setMessages] = useState([])
  const [isBusy, setIsBusy] = useState(false)
  // 'checking' | 'online' | 'unavailable'
  const [status, setStatus] = useState('checking')
  const controllerRef = useRef(null)
  const nextId = useRef(1)

  // Статус сервиса узнаём только после открытия чата (компонент загружается лениво)
  useEffect(() => {
    let isCurrent = true
    fetch('/api/chat')
      .then((response) => response.json())
      .then((data) => isCurrent && setStatus(data.available ? 'online' : 'unavailable'))
      .catch(() => isCurrent && setStatus('unavailable'))
    return () => {
      isCurrent = false
    }
  }, [])

  // При закрытии компонента прерываем запрос
  useEffect(() => () => controllerRef.current?.abort(), [])

  function patch(id, change) {
    setMessages((all) => all.map((m) => (m.id === id ? { ...m, ...change(m) } : m)))
  }

  async function request(history, mode) {
    const answer = { id: nextId.current++, role: 'assistant', content: '', mode }
    setMessages([...history, answer])
    setIsBusy(true)
    const controller = new AbortController()
    controllerRef.current = controller
    let failure = null

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          mode,
          lang,
          messages: history
            .filter((m) => !m.error && m.content)
            .slice(-11)
            .map(({ role, content }) => ({ role, content })),
        }),
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        failure = data.error ?? 'unavailable'
      } else {
        let finished = false
        await readEvents(response, (event) => {
          if (event.type === 'delta') patch(answer.id, (m) => ({ content: m.content + event.text }))
          if (event.type === 'meta') patch(answer.id, () => ({ allowedUrls: event.allowedUrls }))
          if (event.type === 'actions') patch(answer.id, () => ({ actions: event.actions }))
          if (event.type === 'error') failure = event.code
          if (event.type === 'done') finished = true
        })
        if (!finished && !failure) failure = 'unavailable'
      }
    } catch (error) {
      if (error.name !== 'AbortError') failure = 'unavailable'
    }

    // Запрос отменён очисткой диалога — ничего не меняем
    if (controllerRef.current !== controller) return
    if (controller.signal.aborted) patch(answer.id, () => ({ stopped: true }))
    else if (failure) patch(answer.id, () => ({ error: failure, content: '' }))
    if (failure === 'unavailable') setStatus('unavailable')
    if (!failure && !controller.signal.aborted) setStatus('online')
    setIsBusy(false)
  }

  function send(text, mode = 'chat') {
    const content = text.trim()
    if (!content || isBusy) return
    request([...messages, { id: nextId.current++, role: 'user', content, mode }], mode)
  }

  // Повторить: убираем неудачный ответ и отправляем тот же вопрос
  function retry() {
    if (isBusy) return
    const history = messages.slice(0, -1)
    request(history, history.at(-1).mode)
  }

  function stop() {
    controllerRef.current?.abort()
  }

  function clear() {
    controllerRef.current?.abort()
    controllerRef.current = null
    setMessages([])
    setIsBusy(false)
  }

  return { messages, isBusy, status, send, retry, stop, clear }
}
