// ============================================================
//  ЛИЧНЫЕ ДАННЫЕ И ТЕКСТЫ ПРОФИЛЯ
//  Редактируйте этот файл, чтобы изменить содержимое сайта —
//  компоненты трогать не нужно.
//
//  Правило: если данных пока нет — ставьте null.
//  Элемент с null на сайте просто не появится (никаких пустых кнопок).
// ============================================================

// Фото подключается в data/images.js (инструкция там же)
import { profilePhoto } from '../images.js'

const email = 'elenapalermo2608@gmail.com'

// false скрывает кнопки CV на обоих языках (сами PDF тогда тоже не публикуйте).
export const CV_PUBLISHED = true

export const profile = {
  name: 'Elena Kuznetsova',
  // Имя и фамилия отдельно — для крупного заголовка на главном экране
  firstName: 'Elena',
  lastName: 'Kuznetsova',
  role: 'Full Stack Developer',
  // Направления, которые показываются рядом с ролью на главном экране
  specializations: ['AI Automation', 'AI Agents'],

  photo: profilePhoto,
  photoAlt: 'Portrait of Elena Kuznetsova, Full Stack Developer',

  location: 'Italy',
  workFormat: 'Remote / Hybrid',

  email,

  // Путь к CV. Когда положите файл в public/cv/resume.pdf,
  // замените null на '/cv/resume.pdf'. Потом PDF можно заменять
  // новым файлом с тем же именем — без изменений в коде.
  cvUrl: CV_PUBLISHED ? '/cv/resume.pdf' : null,
  // Имя файла, под которым CV скачается у посетителя
  cvFileName: 'Elena_Kuznetsova_CV.pdf',

  // Адрес формы Formspree для раздела Contact.
  // Это не секрет: он виден в коде любой страницы с формой.
  formEndpoint: 'https://formspree.io/f/xppdzrkv',
}

// Ссылки на соцсети и контакты (используются в Hero, Contact и Footer).
// type определяет иконку: 'github' | 'linkedin' | 'email'.
export const socialLinks = [
  { type: 'github', label: 'GitHub', url: 'https://github.com/ElenaPalermo' },
  { type: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/elena-kuznetsova-6581413aa/' },
  { type: 'email', label: 'Email', url: `mailto:${email}` },
]

// Описание страницы для поисковиков (такое же стоит в index.html)
export const seo = {
  description:
    'Portfolio of Elena Kuznetsova, Full Stack Developer based in Italy: web applications, AI automation and AI agents.',
}

// Подпись ссылки для пропуска меню (видна при навигации клавиатурой)
export const skipLink = 'Skip to content'

// Тексты главного экрана
export const hero = {
  greeting: "Hello, I'm",
  description:
    'I build modern web applications, backend solutions and automation tools using JavaScript, React, Vue.js, Node.js and Python.',
  // Подпись под описанием; {location} и {workFormat} берутся из profile
  availability: `Based in ${profile.location} · Open to ${profile.workFormat}`,
  buttons: {
    projects: 'View My Projects',
    cv: 'Download CV',
    contact: 'Contact Me',
  },
}
