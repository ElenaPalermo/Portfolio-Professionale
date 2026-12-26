import { useLanguage } from '../../context/languages.js'
import Section from '../ui/Section.jsx'
import TechBadge from '../ui/TechBadge.jsx'
import styles from './Skills.module.css'

/**
 * Technical Skills — сетка карточек-категорий, в каждой список технологий.
 *
 * Здесь два вложенных .map(): внешний перебирает категории,
 * внутренний — технологии внутри категории.
 */
function Skills() {
  const { skills } = useLanguage().content
  return (
    <Section id="skills" title={skills.title}>
      <ul className={styles.grid} role="list">
        {skills.categories.map((category) => (
          // key: React по нему понимает, какой элемент списка какой,
          // когда список меняется. Должен быть уникальным среди «соседей»
          // и стабильным — поэтому берём id категории, а не индекс.
          <li key={category.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{category.title}</h3>

            <ul className={styles.badges} role="list">
              {category.items.map((item) => (
                // Внутри одной категории названия не повторяются —
                // само название подходит как key
                <li key={item}>
                  <TechBadge name={item} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Skills
