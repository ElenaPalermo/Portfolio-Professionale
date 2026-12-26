import { FaDownload } from 'react-icons/fa6'
import { profile } from '../../data/profile.js'
import { resume } from '../../data/resume.js'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import styles from './Resume.module.css'

/** Resume — кнопка скачивания CV. Без файла (cvUrl: null) раздел скрыт. */
function Resume() {
  if (!profile.cvUrl) return null

  return (
    <Section id="resume" title={resume.title}>
      <p className={styles.description}>{resume.description}</p>
      {/* download задаёт имя, под которым файл сохранится у посетителя */}
      <Button href={profile.cvUrl} icon={FaDownload} download={profile.cvFileName}>
        {resume.buttonLabel}
      </Button>
    </Section>
  )
}

export default Resume
