// ============================================================
//  РАЗДЕЛ ABOUT ME
//  Текст составлен только по фактам из ТЗ — без выдуманного
//  коммерческого опыта. Перечитайте и поправьте формулировки
//  под себя: каждый элемент массива paragraphs — отдельный абзац.
// ============================================================

import { profile } from './profile.js'

export const about = {
  title: 'About Me',

  paragraphs: [
    `I'm a ${profile.role} based in ${profile.location}, looking for my first professional opportunity in IT.`,
    'I completed a programming course where I studied both frontend and backend development. Through my own learning projects I gained hands-on experience building web applications — from user interfaces in React and Vue.js to server-side logic with Node.js, Express and Django.',
    'I have practised designing REST APIs and working with databases such as MongoDB and SQL, and I build Telegram bots in Python. I am especially interested in full stack development and in automating everyday processes with code.',
  ],

  // Короткие факты в карточке рядом с текстом
  highlights: [
    { label: 'Location', value: profile.location },
    { label: 'Work format', value: profile.workFormat },
    { label: 'Focus', value: 'Full Stack Development & Automation' },
    { label: 'Looking for', value: 'First role as a Junior Developer' },
  ],
}
