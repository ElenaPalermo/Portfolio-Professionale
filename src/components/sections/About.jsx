import { useLanguage } from '../../context/languages.js'
import Section from '../ui/Section.jsx'
import styles from './About.module.css'

/**
 * About Me — несколько абзацев о себе и карточка с короткими фактами.
 */
function About() {
  const { about } = useLanguage().content
  return (
    <Section id="about" title={about.title}>
      <div className={styles.layout}>
        <div className={styles.text}>
          {/*
            .map() превращает массив строк в массив элементов <p>.
            key — уникальная «метка» элемента списка для React (подробнее в Skills.jsx).
            Абзацы не меняют порядок, поэтому здесь допустим индекс.
          */}
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* <dl> — «список определений»: пары «термин — значение» */}
        <dl className={styles.facts}>
          {about.highlights.map((item) => (
            <div key={item.label} className={styles.fact}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

export default About
