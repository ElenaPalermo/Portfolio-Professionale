import { useLanguage } from '../../context/languages.js'
import { FaDownload } from 'react-icons/fa6'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import styles from './Resume.module.css'

/** Resume — кнопка скачивания CV. Без файла (cvUrl: null) раздел скрыт. */
function Resume() {
  const { profile, resume } = useLanguage().content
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
