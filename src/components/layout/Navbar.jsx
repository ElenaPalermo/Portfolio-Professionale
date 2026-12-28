import { useEffect, useRef, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { useLanguage } from '../../context/languages.js'
// id секций одинаковы во всех языках, поэтому берём их из английского файла
import { navigation as sections } from '../../data/en/navigation.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx'
import styles from './Navbar.module.css'

// id секций, за которыми следит подсветка меню.
// 'home' (Hero) тоже наблюдаем: когда пользователь наверху страницы,
// активна 'home' и ни один пункт меню не подсвечен.
// Массив создаётся ОДИН раз при загрузке модуля, а не при каждой отрисовке —
// поэтому эффект внутри useActiveSection не перезапускается без нужды.
// 'resume' нет в меню, но наблюдаем и его, чтобы там не оставался подсвеченным GitHub.
const SECTION_IDS = ['home', ...sections.map((item) => item.id), 'resume']

/**
 * Navbar — фиксированная панель навигации сверху страницы.
 * На широких экранах ссылки видны всегда, на узких (< 1200px) спрятаны
 * в выпадающее меню, которое открывается кнопкой-«бургером».
 */
function Navbar() {
  const { navigation, navigationLabels, profile } = useLanguage().content

  // СОСТОЯНИЕ: открыто ли мобильное меню.
  // useState(false) возвращает массив из двух элементов:
  //   isMenuOpen    — текущее значение (сначала false);
  //   setIsMenuOpen — функция, которая меняет значение и заставляет React
  //                   перерисовать компонент с новым значением.
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // ССЫЛКА на DOM-элемент кнопки-бургера: нужна, чтобы вернуть на неё фокус
  // после закрытия меню клавишей Escape (важно для навигации с клавиатуры).
  const toggleButtonRef = useRef(null)

  // Собственный хук: id секции, которая сейчас на экране
  const activeSectionId = useActiveSection(SECTION_IDS)

  function toggleMenu() {
    // Передаём функцию: React даёт ей предыдущее значение, мы возвращаем новое.
    // Это надёжнее, чем setIsMenuOpen(!isMenuOpen), когда обновления идут подряд.
    setIsMenuOpen((wasOpen) => !wasOpen)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  // ЭФФЕКТ: пока меню открыто, слушаем нажатие Escape.
  // useEffect запускает код ПОСЛЕ отрисовки компонента — для работы
  // с тем, что находится вне React (здесь — события документа).
  useEffect(() => {
    // Меню закрыто — слушать нечего
    if (!isMenuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    // Функция очистки (cleanup): React вызовет её перед следующим запуском
    // эффекта и при удалении компонента. Без неё обработчики копились бы.
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen]) // ← массив зависимостей: перезапускать эффект, когда меняется isMenuOpen

  // Класс списка зависит от состояния: .menu или .menu + .menuOpen
  const menuClassName = isMenuOpen ? `${styles.menu} ${styles.menuOpen}` : styles.menu

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label={navigationLabels.main}>
        <a href="#home" className={styles.brand} onClick={closeMenu}>
          {profile.name}
          <span className={styles.brandDot} aria-hidden="true">
            .
          </span>
        </a>

        <button
          ref={toggleButtonRef}
          type="button"
          className={styles.toggle}
          onClick={toggleMenu}
          // aria-expanded сообщает скринридеру, открыто ли меню
          aria-expanded={isMenuOpen}
          aria-controls="primary-menu"
          aria-label={isMenuOpen ? navigationLabels.closeMenu : navigationLabels.openMenu}
        >
          {isMenuOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>

        <ul id="primary-menu" className={menuClassName} role="list">
          {navigation.map((item) => {
            const isActive = item.id === activeSectionId

            return (
              <li key={item.id}>
                {/* После клика по пункту мобильное меню закрывается */}
                <a
                  href={`#${item.id}`}
                  className={isActive ? `${styles.link} ${styles.linkActive}` : styles.link}
                  // aria-current сообщает скринридеру, что это текущий раздел
                  aria-current={isActive ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <LanguageSwitcher />
      </nav>
    </header>
  )
}

export default Navbar
