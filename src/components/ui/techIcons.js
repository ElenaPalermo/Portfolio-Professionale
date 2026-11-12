// Соответствие «название технологии → иконка».
// Используется компонентом TechBadge — в Skills и (позже) в карточках проектов.
// Ключ должен ТОЧНО совпадать с названием в файлах данных ('Vue.js', а не 'Vue').
//
// Наборы иконок react-icons:
//   si — Simple Icons (логотипы брендов)
//   tb — Tabler Icons (для того, чего нет в Simple Icons)
//   fa6 — Font Awesome 6 (нейтральные значки)

import { FaArrowsRotate, FaDatabase, FaRobot } from 'react-icons/fa6'
import {
  SiCss,
  SiDjango,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJson,
  SiMongodb,
  SiNodedotjs,
  SiNpm,
  SiPython,
  SiReact,
  SiTelegram,
  SiVuedotjs,
} from 'react-icons/si'
import { TbApi, TbBrandVscode, TbSql } from 'react-icons/tb'

export const techIcons = {
  HTML5: SiHtml5,
  CSS3: SiCss,
  CSS: SiCss,
  HTML: SiHtml5,
  JavaScript: SiJavascript,
  React: SiReact,
  'Vue.js': SiVuedotjs,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  Python: SiPython,
  Django: SiDjango,
  MongoDB: SiMongodb,
  SQL: TbSql,
  Database: FaDatabase,
  aiogram: FaRobot,
  'Telegram Bot API': SiTelegram,
  asyncio: FaArrowsRotate,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': TbBrandVscode,
  'REST API': TbApi,
  JSON: SiJson,
  npm: SiNpm,
}
