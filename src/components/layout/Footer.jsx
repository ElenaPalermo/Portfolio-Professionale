import { useLanguage } from '../../context/languages.js'
import SocialLinks from '../ui/SocialLinks.jsx'
import styles from './Footer.module.css'

// Год считаем один раз при загрузке: отрисовка должна быть «чистой»
const YEAR = new Date().getFullYear()

/** Подвал: копирайт и ссылки на соцсети. */
function Footer() {
  const { footer, profile, socialLinks } = useLanguage().content

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>
          © {YEAR} {profile.name}. {footer.rights}
        </p>
        <a href={footer.privacy.url} className={styles.privacy}>
          {footer.privacy.label}
        </a>
        <SocialLinks links={socialLinks} />
      </div>
    </footer>
  )
}

export default Footer
