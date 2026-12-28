// Пункты меню навигации.
// id должен совпадать с id секции на странице: { id: 'about' } → <section id="about">.
// Порядок в массиве = порядок пунктов в меню.

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]

// Подписи, которые не видны на экране, но читаются скринридерами.
// Хранятся здесь, чтобы их можно было перевести вместе с остальным текстом.
export const navigationLabels = {
  main: 'Main navigation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  language: 'Language',
}
