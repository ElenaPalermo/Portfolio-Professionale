import { useEffect, useState } from 'react'

/**
 * Собственный хук: какая секция страницы сейчас «активна» (на экране).
 *
 * Пример:
 *   const activeId = useActiveSection(['home', 'about', 'skills'])
 *   // → 'about', когда пользователь читает раздел About
 *
 * Как определяется активная секция:
 * представьте горизонтальную линию на 40% высоты экрана. Активна та секция,
 * которая сейчас пересекает эту линию. Следит за этим браузерный
 * IntersectionObserver — он сам сообщает, когда элемент входит в заданную
 * область или выходит из неё, без постоянной проверки при каждой прокрутке.
 *
 * ВАЖНО: передавайте массив, созданный ВНЕ компонента (константу модуля).
 * Новый массив при каждой отрисовке перезапускал бы эффект каждый раз.
 *
 * @param {string[]} sectionIds — id секций, за которыми следим
 * @returns {string | null} id активной секции или null
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(null)
  // id последней секции, пока страница прокручена до самого низа, иначе null
  const [bottomId, setBottomId] = useState(null)

  useEffect(() => {
    // Находим DOM-элементы секций. filter(Boolean) убирает null —
    // секции, которых пока нет на странице (например, ещё не созданные).
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (sections.length === 0) return

    // Колбэк вызывается, когда какая-то секция пересекла границу области
    function handleIntersect(entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersect, {
      // Сужаем «область наблюдения» до полосы шириной 1% на 40% высоты экрана:
      // отступ сверху −40%, снизу −59%. Секция активна, пока пересекает полосу.
      rootMargin: '-40% 0px -59% 0px',
    })

    sections.forEach((section) => observer.observe(section))

    // Последняя секция может не дотянуться до линии на высоком экране,
    // поэтому внизу страницы считаем активной именно её.
    const lastSection = sections.reduce((last, section) =>
      section.offsetTop > last.offsetTop ? section : last,
    )

    function handleScroll() {
      const page = document.documentElement
      const isAtBottom = window.innerHeight + window.scrollY >= page.scrollHeight - 2
      setBottomId(isAtBottom ? lastSection.id : null)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    // Cleanup: прекращаем наблюдение при удалении компонента
    // или перед повторным запуском эффекта
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds])

  return bottomId ?? activeId
}
