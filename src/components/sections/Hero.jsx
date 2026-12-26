import { useLanguage } from '../../context/languages.js'
import { FaArrowRight, FaDownload, FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import styles from './Hero.module.css'

/**
 * Hero — главный экран: имя, роль, описание, основные кнопки и соцсети.
 * Не принимает props: тексты берёт из useLanguage().
 * (Секция используется на странице один раз, поэтому передавать данные
 * через props из App не нужно — так проще.)
 */
function Hero() {
  const { hero, profile, socialLinks } = useLanguage().content
  // Если фото есть — макет в две колонки, иначе — одна колонка по центру
  const layoutClass = profile.photo ? `${styles.layout} ${styles.withPhoto}` : styles.layout

  return (
    <Section id="home" className={styles.hero} labelledBy="hero-title">
      <div className={layoutClass}>
        <div className={styles.content}>
          <h1 id="hero-title" className={styles.title}>
            {hero.greeting} <span className={styles.name}>{profile.name}</span>.
          </h1>

          <p className={styles.role}>{[profile.role, ...profile.specializations].join(' · ')}</p>
          <p className={styles.description}>{hero.description}</p>

          <div className={styles.actions}>
            <Button href="#projects" icon={FaArrowRight}>
              {hero.buttons.projects}
            </Button>

            {/* Кнопка CV появится, только когда в profile.js указан cvUrl */}
            {profile.cvUrl && (
              <Button href={profile.cvUrl} variant="outline" icon={FaDownload} download={profile.cvFileName}>
                {hero.buttons.cv}
              </Button>
            )}

            <Button href="#contact" variant="outline" icon={FaEnvelope}>
              {hero.buttons.contact}
            </Button>
          </div>

          <SocialLinks links={socialLinks} />

          <p className={styles.availability}>
            <FaLocationDot aria-hidden="true" />
            {hero.availability}
          </p>
        </div>

        {/* Фото появится, только когда в profile.js указан photo */}
        {profile.photo && (
          <div className={styles.photoWrapper}>
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              className={styles.photo}
              width="400"
              height="400"
              // Фото на первом экране — загружаем сразу и с высоким приоритетом
              fetchPriority="high"
            />
          </div>
        )}
      </div>
    </Section>
  )
}

export default Hero
