import { useLanguage } from '../../context/languages.js'
import { getExternalLinkProps } from '../../utils/links.js'
import Section from '../ui/Section.jsx'
import styles from './Experience.module.css'

/** Experience — места работы из data/<язык>/experience.js. */
function Experience() {
  const { experience, experienceSection } = useLanguage().content
  const { labels } = experienceSection

  return (
    <Section id="experience" title={experienceSection.title}>
      <p className={styles.status}>{experienceSection.status}</p>
      <ul className={styles.list} role="list">
        {experience.map((job) => (
          <li key={job.id} className={styles.item}>
            <p className={styles.period}>{job.period}</p>
            <h3 className={styles.company}>{job.company}</h3>
            <p>{job.role}</p>
            {/* Условный рендер: строка появляется, только если данные есть */}
            {job.location && <p className={styles.muted}>{job.location}</p>}
            {job.sector && (
              <p className={styles.muted}>
                {labels.sector}: {job.sector}
              </p>
            )}
            {job.website && (
              <p className={styles.muted}>
                {labels.website}:{' '}
                <a href={job.website} className={styles.link} {...getExternalLinkProps(job.website)}>
                  {new URL(job.website).hostname}
                </a>
              </p>
            )}
            <ul className={styles.duties}>
              {job.items.map(({ title, text }) => (
                <li key={text}>
                  {title && <strong>{title}: </strong>}
                  {text}
                </li>
              ))}
            </ul>
            <p className={styles.muted}>
              {labels.tech}: {job.tech.join(', ')}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Experience
