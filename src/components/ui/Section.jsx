import { useRevealOnScroll } from '../../hooks/useRevealOnScroll.js'
import styles from './Section.module.css'

/**
 * Общая обёртка для всех разделов страницы (About, Skills, Projects...).
 * Даёт одинаковые отступы, ширину контейнера и оформление заголовка,
 * поэтому каждой секции не нужно повторять эту разметку и стили.
 *
 * Пример:
 *   <Section id="about" title="About Me">
 *     <p>...</p>
 *   </Section>
 *
 * Props:
 *   id       — id секции; на него ведут ссылки меню (#about). Обязателен.
 *   title    — заголовок <h2>. Если не передан, заголовок не выводится (например, в Hero).
 *   children — содержимое секции: всё, что написано между <Section> и </Section>.
 *   className — дополнительный CSS-класс для особых секций (например, Hero
 *               на весь экран). Необязательно.
 *   labelledBy — id заголовка внутри children, если title не передан
 *                (Hero использует свой <h1>). Необязательно.
 */
function Section({ id, title, children, className = '', labelledBy }) {
  // id заголовка нужен для aria-labelledby: скринридер объявит секцию
  // по её заголовку («About Me, region»)
  const titleId = `${id}-title`

  const [ref, isVisible] = useRevealOnScroll()
  // Hero (без title) не анимируем: он на первом экране
  const revealClass = title ? `${styles.reveal} ${isVisible ? styles.visible : ''}` : ''

  return (
    <section
      id={id}
      className={`${styles.section} ${className}`}
      aria-labelledby={title ? titleId : labelledBy}
    >
      <div ref={title ? ref : undefined} className={`${styles.container} ${revealClass}`}>
        {title && (
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  )
}

export default Section
