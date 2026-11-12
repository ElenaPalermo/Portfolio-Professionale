import { FaCode } from 'react-icons/fa6'
import { techIcons } from './techIcons.js'
import styles from './TechBadge.module.css'

/**
 * Значок технологии: иконка + название.
 *
 * Пример:
 *   <TechBadge name="React" />
 *
 * Props:
 *   name — название технологии. По нему из techIcons берётся иконка;
 *          если иконки нет — показываем нейтральный значок </>.
 */
function TechBadge({ name }) {
  // ?? — «если слева null/undefined, возьми значение справа»
  const Icon = techIcons[name] ?? FaCode

  return (
    <span className={styles.badge}>
      {/* Иконка декоративная: название технологии уже написано текстом */}
      <Icon className={styles.icon} aria-hidden="true" />
      {name}
    </span>
  )
}

export default TechBadge
