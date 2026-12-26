// ============================================================
//  РАЗДЕЛ FEATURED PROJECTS
//
//  Сейчас здесь только то, что указано в ТЗ. Всё остальное — null
//  или пустой массив [], и на сайте это просто не отображается:
//    githubUrl: null  → нет кнопки «GitHub Repository»
//    liveUrl: null    → нет кнопки «Live Demo»
//    features: []     → нет списка «Key features»
//    image: null      → вместо скриншота аккуратная заглушка
//    visible: false   → проект скрыт целиком
//
//  КАК ДОБАВИТЬ СКРИНШОТ:
//    1) положите файл в src/assets/images/projects/ (лучше .webp или .jpg,
//       1280×800, без личных данных на экране);
//    2) импортируйте его вверху файла:
//         import mevnScreenshot from '../../assets/images/projects/mevn-news.webp'
//    3) укажите в проекте: image: mevnScreenshot
//       и опишите, что на картинке: imageAlt: 'Home page of MEVN News Platform...'
//
//  Названия в tech должны совпадать с ключами в
//  src/components/ui/techIcons.js — тогда подставится иконка.
//  ПЕРВАЯ технология в tech — главная: её иконка рисуется на заглушке
//  вместо скриншота, поэтому ставьте первой самую характерную.
// ============================================================

export const projectsSection = {
  title: 'Featured Projects',
  labels: {
    features: 'Key features',
    liveDemo: 'Live Demo',
    github: 'GitHub Repository',
  },
}

export const projects = [
  {
    id: 'mevn-news',
    title: 'MEVN News Platform',
    description:
      'Full stack application for publishing and browsing news articles with photos. Article data is stored in MongoDB.',
    tech: ['MongoDB', 'Express.js', 'Vue.js', 'Node.js'],
    features: [], // ← 3–5 реальных функций, например: 'Create and edit articles with photo upload'
    image: null,
    imageAlt: '',
    githubUrl: null, // ← 'https://github.com/ElenaPalermo/...'
    liveUrl: null,
    visible: true,
  },
  {
    id: 'react-app',
    title: 'React Application', // ← замените на настоящее название проекта
    description:
      'React application built with reusable components, state management with React Hooks and data fetched from an API.',
    tech: ['React', 'JavaScript', 'CSS'],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: null,
    liveUrl: null,
    visible: true,
  },
  {
    id: 'django-app',
    title: 'Django Application', // ← замените на настоящее название проекта
    description: 'Web application built with Django, with server-side logic and a database.',
    tech: ['Django', 'Python', 'HTML', 'CSS', 'Database'], // ← 'Database' можно заменить на конкретную БД
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: null,
    liveUrl: null,
    visible: true,
  },
  {
    id: 'telegram-bot',
    title: 'Telegram Bot',
    description:
      'Telegram bot that handles user commands and messages and automates routine tasks.',
    tech: ['Telegram Bot API', 'Python', 'aiogram', 'asyncio'],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: null,
    liveUrl: null, // ← для бота сюда можно указать ссылку https://t.me/имя_бота
    visible: true,
  },
  {
    // Скрыт, пока приложение не будет добавлено в портфолио.
    // Чтобы показать: заполните поля и поставьте visible: true.
    id: 'android-app',
    title: 'Android Application',
    description: null,
    tech: [],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: null,
    liveUrl: null,
    visible: false,
  },
]
