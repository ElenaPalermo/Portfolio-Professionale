// ============================================================
//  РАЗДЕЛ ABOUT ME
//  Текст составлен по CV (public/cv/resume-it.pdf, «Profilo professionale»).
//  Каждый элемент массива paragraphs — отдельный абзац.
// ============================================================

import { profile } from './profile.js'

export const about = {
  title: 'About Me',

  paragraphs: [
    'Software developer with professional experience in web development and skills focused on building AI assistants, intelligent agents, Large Language Model (LLM) integration and Retrieval-Augmented Generation (RAG) architectures.',
    'Skills in Python backend development, API integration, process automation and full stack web development. I combine professional web experience with specialised training in Python and JavaScript, with the goal of building AI applications and automation solutions that support business processes.',
  ],

  // Короткие факты в карточке рядом с текстом
  highlights: [
    { label: 'Location', value: profile.location },
    { label: 'Work format', value: profile.workFormat },
    { label: 'Focus', value: 'AI Agents, LLM Integration & Full Stack' },
    { label: 'Experience', value: 'Web Developer, 2020–2023 and 2024–2026' },
    { label: 'Languages', value: 'Russian (native), Italian (fluent), English (confident)' },
    { label: 'Start date', value: 'Available immediately' },
  ],
}
