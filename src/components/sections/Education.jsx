import { useLanguage } from '../../context/languages.js'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import styles from './Education.module.css'

/** Education — список дипломов из data/<язык>/education.js. */
function Education() {
  const { education, educationSection } = useLanguage().content
  // Если данных нет, компонент возвращает null — React ничего не отрисует
  if (education.length === 0) return null

  return (
    <Section id="education" title={educationSection.title}>
      <ul className={styles.list} role="list">
        {education.map((item) => (
          // key помогает React различать элементы списка
          <li key={item.id} className={styles.item}>
            <p className={styles.period}>{item.period}</p>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.school}>
              {item.school} · {item.schoolType}
            </p>
            {item.description && <p>{item.description}</p>}
            {item.certificateUrl && (
              <Button
                href={item.certificateUrl}
                variant="outline"
                icon={FaArrowUpRightFromSquare}
              >
                {educationSection.labels.certificate}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Education
