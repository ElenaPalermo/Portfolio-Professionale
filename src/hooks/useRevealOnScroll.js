import { useEffect, useRef, useState } from 'react'

// Анимацию не включаем, если пользователь просит меньше движения
// или браузер не умеет IntersectionObserver
function canAnimate() {
  return (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Следит, появился ли элемент на экране.
 *   const [ref, isVisible] = useRevealOnScroll()
 *   <div ref={ref} className={isVisible ? '' : styles.hidden}>
 * Один раз показанный элемент больше не прячется.
 */
export function useRevealOnScroll() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(() => !canAnimate())

  useEffect(() => {
    if (isVisible || !ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      // Срабатывает, когда элемент поднялся на 40px выше нижнего края экрана
      { rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [isVisible])

  return [ref, isVisible]
}
