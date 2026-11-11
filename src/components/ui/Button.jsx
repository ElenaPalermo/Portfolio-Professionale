import { getExternalLinkProps } from '../../utils/links.js'
import styles from './Button.module.css'

/**
 * Единая кнопка для всего сайта.
 *
 * Если передан href — рендерится ссылка <a> (переход по якорю, внешний сайт,
 * скачивание файла). Если href нет — настоящая кнопка <button> (например, отправка формы).
 * Для пользователя они выглядят одинаково, но для браузера и скринридеров
 * это разные элементы, поэтому важно выбирать правильный.
 *
 * Пример:
 *   <Button href="#projects">View My Projects</Button>
 *   <Button href="/cv/resume.pdf" variant="outline" download>Download CV</Button>
 *   <Button type="submit" disabled={isSending}>Send Message</Button>
 *
 * Props:
 *   variant  — 'primary' (градиент) или 'outline' (рамка). По умолчанию 'primary'.
 *   href     — адрес ссылки; если не указан, будет <button>.
 *   icon     — компонент иконки из react-icons (необязательно), например FaGithub.
 *   children — содержимое кнопки (текст), то, что написано между тегами.
 *   ...rest  — все остальные props (onClick, download, type, disabled, aria-label...)
 *              передаются элементу как есть.
 */
function Button({ variant = 'primary', href, icon: Icon, children, ...rest }) {
  // Собираем строку классов: общий .button + класс варианта (.primary / .outline)
  const className = `${styles.button} ${styles[variant]}`

  // Содержимое одинаковое для <a> и <button>, поэтому описываем его один раз
  const content = (
    <>
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      <span>{children}</span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={className} {...getExternalLinkProps(href)} {...rest}>
        {content}
      </a>
    )
  }

  // type="button" по умолчанию: иначе кнопка внутри <form> случайно отправит форму.
  // Если в rest придёт type="submit", он перезапишет значение по умолчанию.
  return (
    <button type="button" className={className} {...rest}>
      {content}
    </button>
  )
}

export default Button
