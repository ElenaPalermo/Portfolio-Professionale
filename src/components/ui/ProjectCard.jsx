import { FaArrowUpRightFromSquare, FaCode, FaGithub, FaGooglePlay, FaTelegram } from 'react-icons/fa6'
import { projectImages } from '../../data/images.js'
import Button from './Button.jsx'
import TechBadge from './TechBadge.jsx'
import { techIcons } from './techIcons.js'
import styles from './ProjectCard.module.css'

/**
 * Карточка проекта.
 *
 * Отображает только те части, для которых есть данные:
 *   - нет image      → заглушка с иконкой основной технологии (не фейковый скриншот);
 *   - пустой features → нет блока «Key features»;
 *   - нет githubUrl / liveUrl → нет соответствующей кнопки;
 *   - нет ни одной ссылки → нет блока кнопок вообще.
 *
 * Props:
 *   project — объект проекта из data/<язык>/projects.js
 *   labels  — подписи (features, details, кнопки и т. д.) из data/<язык>/projects.js
 */
function ProjectCard({ project, labels }) {
  // Деструктуризация объекта: достаём нужные поля в отдельные переменные
  const { id, title, description, tech, features, imageAlt, githubUrl, liveUrl } = project
  const { status, period, note, sections = [], telegramUrl, storeUrl } = project
  const image = projectImages[id] ?? project.image

  const hasFeatures = features.length > 0
  const hasLinks = Boolean(githubUrl || liveUrl || telegramUrl || storeUrl)

  // id заголовка — чтобы связать с ним список функций для скринридера
  const titleId = `project-${id}-title`

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.media}>
        {image ? (
          <img
            src={image}
            alt={imageAlt}
            className={styles.image}
            width="1280"
            height="800"
            // Карточки ниже первого экрана — грузим, только когда до них долистали
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectPlaceholder tech={tech} />
        )}
      </div>

      <div className={styles.body}>
        <h3 id={titleId} className={styles.title}>
          {title}
        </h3>

        {(status || period) && (
          <dl className={styles.meta}>
            {status && (
              <div>
                <dt>{labels.status}: </dt>
                <dd>{status}</dd>
              </div>
            )}
            {period && (
              <div>
                <dt>{labels.period}: </dt>
                <dd>{period}</dd>
              </div>
            )}
          </dl>
        )}

        {description && <p className={styles.description}>{description}</p>}

        {tech.length > 0 && (
          <ul className={styles.tech} role="list">
            {tech.map((name) => (
              <li key={name}>
                <TechBadge name={name} />
              </li>
            ))}
          </ul>
        )}

        {hasFeatures && (
          <div className={styles.features}>
            <h4 className={styles.featuresTitle}>{labels.features}</h4>
            <ul className={styles.featuresList}>
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {/* <details> — раскрывающийся блок самого браузера, без useState */}
        {sections.length > 0 && (
          <details className={styles.details}>
            <summary>{labels.details}</summary>
            {sections.map((section) => (
              <div key={section.title}>
                <h4 className={styles.featuresTitle}>{section.title}</h4>
                {section.text && <p>{section.text}</p>}
                {section.items.length > 0 && (
                  <ul className={styles.featuresList}>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </details>
        )}

        {note && <p className={styles.note}>{note}</p>}

        {hasLinks && (
          <div className={styles.actions}>
            {liveUrl && (
              <Button href={liveUrl} icon={FaArrowUpRightFromSquare}>
                {labels.liveDemo}
              </Button>
            )}
            {storeUrl && (
              <Button href={storeUrl} icon={FaGooglePlay}>
                {labels.store}
              </Button>
            )}
            {telegramUrl && (
              <Button href={telegramUrl} variant="outline" icon={FaTelegram}>
                {labels.telegram}
              </Button>
            )}
            {githubUrl && (
              <Button href={githubUrl} variant="outline" icon={FaGithub}>
                {labels.github}
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

/**
 * Заглушка вместо скриншота: крупная иконка основной (первой) технологии
 * на фоне с мягким градиентом. Чисто декоративная — aria-hidden,
 * потому что название проекта и технологии уже есть в карточке текстом.
 *
 * Это второй компонент в том же файле: он нужен только ProjectCard,
 * поэтому не экспортируется и не выносится в отдельный файл.
 */
function ProjectPlaceholder({ tech }) {
  const Icon = techIcons[tech[0]] ?? FaCode

  return (
    <div className={styles.placeholder} aria-hidden="true">
      <Icon className={styles.placeholderIcon} />
    </div>
  )
}

export default ProjectCard
