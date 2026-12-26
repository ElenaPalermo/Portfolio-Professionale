import { useLanguage } from '../../context/languages.js'
import { FaArrowRight, FaDownload, FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import TechBackground from '../ui/TechBackground.jsx'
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
      {/* С фото правая часть занята, поэтому декорации не показываем */}
      {!profile.photo && <TechBackground />}

      <div className={layoutClass}>
        <div className={styles.content}>
          {/* Элементы с классом .reveal появляются по очереди; --step задаёт очередь */}
          <div>
            {/* {' '} разделяют слова для скринридеров: визуально это три строки */}
            <h1 id="hero-title" className={styles.title}>
              <span className={`${styles.greeting} ${styles.reveal}`} style={{ '--step': 0 }}>
                {hero.greeting}
              </span>{' '}
              <span className={`${styles.firstName} ${styles.reveal}`} style={{ '--step': 1 }}>
                {/* Растягиваем внутренний span: transform внешнего занят анимацией появления */}
                <span className={styles.stretch}>{profile.firstName}</span>
              </span>{' '}
              <span className={styles.lastName} style={{ '--step': 2 }}>
                {profile.lastName}.
              </span>
            </h1>

            <div
              className={`${styles.line} ${styles.reveal}`}
              style={{ '--step': 3 }}
              aria-hidden="true"
            />

            <div className={`${styles.about} ${styles.reveal}`} style={{ '--step': 4 }}>
              <p className={styles.role}>
                {[profile.role, ...profile.specializations].join(' · ')}
              </p>
              <p className={styles.description}>{hero.description}</p>
            </div>
          </div>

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
