// ============================================================
//  РАЗДЕЛ ABOUT ME
//  Текст составлен по CV (public/cv/resume.pdf).
//  Каждый элемент массива paragraphs — отдельный абзац.
// ============================================================

import { profile } from './profile.js'

export const about = {
  title: 'About Me',

  paragraphs: [
    `I'm a ${profile.role} based in ${profile.location}, with a technical focus on AI assistants, intelligent agents, LLM integration and Retrieval-Augmented Generation (RAG).`,
    'I have worked as a web developer part-time at EGT Informatica since November 2024, and before that as a freelancer for AC Alliance (March 2021 – December 2023), where I developed and maintained the corporate website.',
    'My skills include Python backend development, API integration, process automation and full stack web technologies. I focus on building maintainable AI-powered applications and automation solutions for business workflows.',
  ],

  // Короткие факты в карточке рядом с текстом
  highlights: [
    { label: 'Location', value: profile.location },
    { label: 'Work format', value: profile.workFormat },
    { label: 'Focus', value: 'AI Agents, LLM Integration & Full Stack' },
    { label: 'Experience', value: 'Web Developer, 2021–2023 and 2024–present' },
  ],
}
