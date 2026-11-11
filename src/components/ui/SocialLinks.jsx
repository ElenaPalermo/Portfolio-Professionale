import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { getExternalLinkProps } from '../../utils/links.js'
import styles from './SocialLinks.module.css'

// Соответствие «тип ссылки → иконка». Данные (profile.js) хранят только строку
// 'github' / 'linkedin' / 'email', а какую картинку рисовать, решает компонент.
// Так в файлах данных нет React-кода, и их легко редактировать.
const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}

/**
 * Список ссылок на соцсети / контакты в виде иконок.
 * Используется в Hero, Contact и Footer — с одними и теми же данными.
 *
 * Пример:
 *   <SocialLinks links={[
 *     { type: 'github', label: 'GitHub', url: 'https://github.com/username' },
 *     { type: 'linkedin', label: 'LinkedIn', url: null },  // ← не будет показана
 *   ]} />
 *
 * Props:
 *   links      — массив объектов { type, label, url }.
 *   showLabels — показывать подписи рядом с иконками (по умолчанию только иконки).
 */
function SocialLinks({ links, showLabels = false }) {
  // Правило проекта: нет адреса — нет ссылки. filter оставляет только элементы с url.
  const availableLinks = links.filter((link) => link.url)

  // Если показывать нечего — не рендерим даже пустой <ul>
  if (availableLinks.length === 0) {
    return null
  }

  return (
    <ul className={styles.list} role="list">
      {availableLinks.map((link) => {
        const Icon = ICONS[link.type]

        return (
          <li key={link.type}>
            <a
              href={link.url}
              className={showLabels ? styles.linkWithLabel : styles.link}
              // Если подпись скрыта, у ссылки-иконки должно быть доступное имя
              aria-label={showLabels ? undefined : link.label}
              {...getExternalLinkProps(link.url)}
            >
              {Icon && <Icon className={styles.icon} aria-hidden="true" />}
              {showLabels && <span>{link.label}</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default SocialLinks
