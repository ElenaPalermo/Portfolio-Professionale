// ============================================================
//  ИТАЛЬЯНСКАЯ ВЕРСИЯ
//  Здесь только переведённые тексты. Ссылки, технологии, картинки
//  и флаги visible берутся из data/en/ — меняйте их там, один раз.
//  Новый проект или диплом без перевода покажется по-английски.
// ============================================================

import * as en from '../en/index.js'

export const socialLinks = en.socialLinks

export const profile = {
  ...en.profile,
  location: 'Italia',
  // Итальянская версия сайта отдаёт итальянское CV
  cvUrl: '/cv/resume-it.pdf',
  cvFileName: 'Elena_Kuznetsova_CV_IT.pdf',
  workFormat: 'Remoto / Ibrido',
  photoAlt: 'Ritratto di Elena Kuznetsova',
}

export const hero = {
  greeting: 'Ciao, sono',
  description:
    'Sviluppo applicazioni web moderne, soluzioni backend e strumenti di automazione con JavaScript, React, Vue.js, Node.js e Python.',
  availability: `Vivo in ${profile.location} · Disponibile per lavoro da remoto o ibrido`,
  buttons: {
    projects: 'Vedi i miei progetti',
    cv: 'Scarica il CV',
    contact: 'Contattami',
  },
}

export const navigation = [
  { id: 'about', label: 'Chi sono' },
  { id: 'skills', label: 'Competenze' },
  { id: 'projects', label: 'Progetti' },
  { id: 'education', label: 'Formazione' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contatti' },
]

export const navigationLabels = {
  main: 'Navigazione principale',
  openMenu: 'Apri il menu',
  closeMenu: 'Chiudi il menu',
  language: 'Lingua',
}

export const about = {
  title: 'Chi sono',
  paragraphs: [
    `Sono ${profile.role} e vivo in ${profile.location}. Mi concentro su assistenti IA, agenti intelligenti, integrazione di LLM e Retrieval-Augmented Generation (RAG).`,
    'Lavoro come sviluppatrice web part-time presso EGT Informatica da novembre 2024. In precedenza ho lavorato come freelance per AC Alliance (marzo 2021 – dicembre 2023), dove ho sviluppato e mantenuto il sito aziendale.',
    'Le mie competenze comprendono lo sviluppo backend in Python, l’integrazione di API, l’automazione dei processi e le tecnologie web full stack. Mi dedico a creare applicazioni basate sull’IA, facili da mantenere, e soluzioni di automazione per i processi aziendali.',
  ],
  highlights: [
    { label: 'Sede', value: profile.location },
    { label: 'Modalità di lavoro', value: profile.workFormat },
    { label: 'Specializzazione', value: 'Agenti IA, integrazione LLM e Full Stack' },
    { label: 'Esperienza', value: 'Sviluppatrice web, 2021–2023 e dal 2024' },
  ],
}

// Названия технологий не переводятся, только заголовки категорий
const skillTitles = {
  ai: 'IA e LLM',
  backend: 'Backend e linguaggi',
  databases: 'Database',
  devops: 'DevOps, cloud e strumenti',
}

export const skills = {
  title: 'Competenze tecniche',
  categories: en.skills.categories.map((category) => ({
    ...category,
    title: skillTitles[category.id] ?? category.title,
  })),
}

// Берём объект из en и заменяем в нём только переведённые поля (по id)
function translate(items, texts) {
  return items.map((item) => ({ ...item, ...texts[item.id] }))
}

export const projectsSection = {
  title: 'Progetti in evidenza',
  labels: {
    features: 'Funzionalità principali',
    liveDemo: 'Demo online',
    github: 'Repository GitHub',
  },
}

export const projects = translate(en.projects, {
  'mevn-news': {
    title: 'Piattaforma di notizie MEVN',
    description:
      'Applicazione full stack per pubblicare e consultare notizie con foto. I dati degli articoli sono salvati in MongoDB.',
  },
  'react-app': {
    title: 'Applicazione React',
    description:
      'Applicazione React realizzata con componenti riutilizzabili, gestione dello stato con i React Hooks e dati ottenuti da un’API.',
  },
  'django-app': {
    title: 'Applicazione Django',
    description: 'Applicazione web realizzata con Django, con logica lato server e un database.',
  },
  'telegram-bot': {
    title: 'Bot Telegram',
    description:
      'Bot Telegram che gestisce comandi e messaggi degli utenti e automatizza le attività di routine.',
  },
})

export const educationSection = {
  title: 'Formazione',
  labels: { certificate: 'Vedi il certificato' },
}

const diploma = {
  schoolType: 'Scuola di programmazione online',
  description:
    'Percorso di formazione professionale completato con discussione del progetto finale.',
}

export const education = translate(en.education, {
  'itproger-python': {
    ...diploma,
    title: 'Diploma — Professione Python Developer',
    period: '23/09/2026 – 02/12/2026',
  },
  'itproger-javascript': {
    ...diploma,
    title: 'Diploma — Professione JavaScript Developer',
    period: '23/07/2026 – 23/09/2026',
  },
  itmo: {
    title: 'Laurea triennale in Informatica e Programmazione',
    school: 'Università ITMO',
    schoolType:
      'Facoltà di Tecnologie dell’informazione e Programmazione (FITiP), San Pietroburgo',
    period: 'settembre 2016 – giugno 2019',
  },
})

export const github = {
  ...en.github,
  description: 'Il codice sorgente e i repository sono disponibili sul mio profilo GitHub.',
  buttonLabel: 'Vai al profilo GitHub',
}

export const resume = {
  title: 'Curriculum',
  description: 'Scarica il mio CV in formato PDF.',
  buttonLabel: 'Scarica il CV',
}

export const contact = {
  title: 'Contatti',
  intro: 'Scrivimi tramite il modulo oppure contattami direttamente.',
  info: { location: 'Sede', workFormat: 'Modalità di lavoro' },
  form: {
    fields: { name: 'Nome', email: 'Email', subject: 'Oggetto', message: 'Messaggio' },
    submit: 'Invia messaggio',
    sending: 'Invio in corso…',
    success: 'Grazie! Il tuo messaggio è stato inviato.',
    failure: 'Non è stato possibile inviare il messaggio. Riprova o scrivimi direttamente via email.',
  },
  errors: {
    required: 'Questo campo è obbligatorio.',
    email: 'Inserisci un indirizzo email valido.',
    messageTooShort: 'Scrivi almeno {min} caratteri.',
  },
  minMessageLength: en.contact.minMessageLength,
}

export const footer = {
  rights: 'Tutti i diritti riservati.',
}
