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
 */
function Section({ id, title, children }) {
  // id заголовка нужен для aria-labelledby: скринридер объявит секцию
  // по её заголовку («About Me, region»)
  const titleId = `${id}-title`

  return (
    <section id={id} className={styles.section} aria-labelledby={title ? titleId : undefined}>
      <div className={styles.container}>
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
