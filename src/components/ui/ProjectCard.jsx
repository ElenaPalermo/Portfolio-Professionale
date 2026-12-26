import { FaArrowUpRightFromSquare, FaCode, FaGithub } from 'react-icons/fa6'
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
 *   labels  — подписи (features, liveDemo, github) из data/<язык>/projects.js
 */
function ProjectCard({ project, labels }) {
  // Деструктуризация объекта: достаём нужные поля в отдельные переменные
  const { id, title, description, tech, features, image, imageAlt, githubUrl, liveUrl } = project

  const hasFeatures = features.length > 0
  const hasLinks = Boolean(githubUrl || liveUrl)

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

        {hasLinks && (
          <div className={styles.actions}>
            {liveUrl && (
              <Button href={liveUrl} icon={FaArrowUpRightFromSquare}>
                {labels.liveDemo}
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
