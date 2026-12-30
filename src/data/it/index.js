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
  cvUrl: en.CV_PUBLISHED ? '/cv/resume-it.pdf' : null,
  cvFileName: 'Elena_Kuznetsova_CV_IT.pdf',
  workFormat: 'Remoto',
  photoAlt: 'Ritratto di Elena Kuznetsova',
}

export const seo = {
  description:
    'Portfolio di Elena Kuznetsova, Full Stack Developer in Italia: applicazioni web, automazione con l’IA e agenti IA.',
}

export const skipLink = 'Vai al contenuto'

export const hero = {
  greeting: 'Ciao, sono',
  description:
    'Sviluppo applicazioni web moderne, soluzioni backend e strumenti di automazione con JavaScript, React, Vue.js, Node.js e Python.',
  availability: `Vivo in ${profile.location} · Disponibile per lavoro da remoto`,
  buttons: {
    projects: 'Vedi i miei progetti',
    cv: 'Scarica il CV',
    contact: 'Contattami',
  },
}

export const navigation = [
  { id: 'about', label: 'Chi sono' },
  { id: 'experience', label: 'Esperienza' },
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
    'Sviluppatrice software con esperienza professionale nello sviluppo web e competenze orientate alla realizzazione di assistenti AI, agenti intelligenti, integrazione di Large Language Models (LLM) e architetture Retrieval-Augmented Generation (RAG).',
    'Competenze nello sviluppo backend in Python, nell’integrazione di API, nell’automazione dei processi e nello sviluppo web full-stack. Unisce l’esperienza professionale nel web alla formazione specialistica in Python e JavaScript, con l’obiettivo di realizzare applicazioni AI e soluzioni di automazione a supporto dei processi aziendali.',
  ],
  highlights: [
    { label: 'Sede', value: profile.location },
    { label: 'Modalità di lavoro', value: profile.workFormat },
    { label: 'Specializzazione', value: 'Agenti IA, integrazione LLM e Full Stack' },
    { label: 'Esperienza', value: 'Sviluppatrice web, 2020–2023 e 2024–2026' },
    { label: 'Lingue', value: 'Russo (madrelingua), italiano (C1), inglese (B2)' },
    { label: 'Disponibilità', value: 'Immediata' },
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

export const experienceSection = {
  title: 'Esperienza lavorativa',
  status: 'Attualmente freelance',
  labels: { sector: 'Settore', website: 'Sito web', tech: 'Tecnologie' },
}

export const experience = translate(en.experience, {
  'ac-alliance': {
    role: 'Sviluppatrice Web (Web Developer) — Freelance, da remoto',
    period: 'Dic 2024 – Nov 2026',
    location: 'San Pietroburgo, Russia (da remoto)',
    items: [
      {
        title: null,
        text: 'Sviluppo e manutenzione del sito web aziendale, a supporto della funzionalità e della continuità operativa.',
      },
      {
        title: null,
        text: 'Implementazione e personalizzazione di funzionalità frontend e backend mediante JavaScript e soluzioni basate su CMS.',
      },
      {
        title: null,
        text: 'Gestione dei contenuti, manutenzione ordinaria e straordinaria e amministrazione tecnica del sito.',
      },
      {
        title: null,
        text: 'Analisi e risoluzione di bug, monitoraggio della stabilità e ottimizzazione delle prestazioni.',
      },
      {
        title: null,
        text: 'Supporto tecnico continuativo per garantire l’affidabilità della piattaforma.',
      },
    ],
    tech: [
      'HTML',
      'CSS',
      'JavaScript',
      'CMS',
      'sviluppo backend',
    ],
  },
  egt: {
    role: 'Sviluppatrice Web (Web Developer) — Part-time',
    period: 'Mar 2020 – Nov 2023',
    sector: 'assistenza informatica e IT',
    items: [
      {
        title: 'Sito web aziendale',
        text: 'sviluppo, aggiornamento e ottimizzazione delle pagine dedicate ai servizi (riparazione PC, assistenza tecnica, contratti di manutenzione) e dei flussi di richiesta preventivo e prenotazione.',
      },
      {
        title: 'Portale clienti e ticketing',
        text: 'progettazione e gestione dell’area riservata per il tracciamento delle riparazioni, l’apertura di ticket di supporto e la consultazione di fatture e storico interventi.',
      },
      {
        title: 'Integrazioni e automazione interna',
        text: 'integrazione del sito con CRM, gestionali, magazzino e canali di comunicazione (WhatsApp, Telegram, telefonia); sviluppo di dashboard interne e reportistica operativa.',
      },
      {
        title: 'Infrastruttura e sicurezza',
        text: 'gestione di hosting, certificati SSL, backup, aggiornamenti, protezione anti-bot e supporto ai servizi web interni.',
      },
    ],
    tech: [
      'HTML',
      'CSS',
      'JavaScript',
      'PHP',
      'WordPress',
      'MariaDB',
      'CMS',
      'sviluppo backend',
    ],
  },
})

export const projectsSection = {
  title: 'Progetti in evidenza',
  labels: {
    features: 'Funzionalità principali',
    details: 'Dettagli del progetto',
    status: 'Stato del progetto',
    period: 'Periodo di sviluppo',
    telegram: 'Bot Telegram',
    store: 'Google Play',
    liveDemo: 'Demo online',
    github: 'Repository GitHub',
  },
}

export const projects = translate(en.projects, {
  'process-progress': {
    title: 'Process Progress: piattaforma web aziendale per una software house di automazione e IA',
    status: 'MVP completato, in fase di verifica tecnica in ambiente chiuso con dati fittizi',
    period: 'novembre 2026 – in corso',
    note: 'Repository privato; architettura e frammenti di codice disponibili su richiesta durante un colloquio.',
    description: 'Piattaforma web per una software house specializzata in automazione dei processi, agenti IA e soluzioni LLM on-premise, rivolta ad aziende potenziali clienti. Presenta servizi complessi in modo chiaro e raccoglie le richieste di contatto in sicurezza. L’architettura è a zone isolate: il frontend comunica solo tramite API, mentre database e cache restano su una rete interna non esposta.',
    sections: [
      {
        title: 'Intelligenza artificiale',
        text: 'Infrastruttura predisposta per le evoluzioni previste (consulente IA, demo di agenti e base di conoscenza RAG), con PostgreSQL + pgvector già nello stack. Queste funzionalità non fanno parte dell’MVP. Sviluppo assistito dall’IA (Claude Code) sotto la mia direzione, dai requisiti alla revisione di ogni fase.',
        items: [],
      },
      {
        title: 'Backend, API, dati e automazione',
        text: 'API REST versionata in FastAPI con validazione lato server, protezione anti-spam e rate limiting su più livelli. Coda di notifiche con servizio di invio separato via SMTP, migrazioni versionate con Alembic e conservazione dei dati con scadenze configurabili. Backup, monitoraggio e rinnovo dei certificati TLS sono automatizzati.',
        items: [],
      },
      {
        title: 'Funzionalità e risultati',
        text: null,
        items: [
          'sito multipagina con cinque aree di servizio, tema chiaro/scuro e design conforme a WCAG 2.2 AA;',
          'blocco automatico della build di produzione in presenza di testi non approvati;',
          'backup giornalieri cifrati con verifica automatica del ripristino;',
          'container senza privilegi di root, build riproducibili e log di accesso senza indirizzi IP.',
        ],
      },
    ],
  },
  'casa-sole-palermo': {
    title: 'Casa Sole Palermo: assistente FAQ omnicanale (RAG + LLM) per un B&B',
    status: 'Completato e online (progetto dimostrativo per un B&B immaginario)',
    period: 'dicembre 2026',
    description: 'Assistente virtuale che risponde alle domande ricorrenti degli ospiti in italiano e in inglese e alleggerisce il lavoro dei proprietari, a cui passa le domande senza risposta. L’architettura esagonale (Ports & Adapters) usa un unico nucleo per la chat del sito, Telegram e WhatsApp, così un nuovo canale si aggiunge senza modificare la logica centrale.',
    sections: [
      {
        title: 'Assistente AI, LLM e pipeline RAG',
        text: 'Risposte generate con Claude Haiku usando solo la guida della casa, con le fonti sempre indicate.',
        items: [
          'embedding multilingue eseguiti in locale e ricerca per similarità coseno, con soglia calibrata su domande di prova;',
          'memoria della conversazione per le domande di seguito;',
          'passaggio ai proprietari quando la guida non contiene la risposta;',
          'fallback automatico a un provider Mock se l’API non è disponibile.',
        ],
      },
      {
        title: 'Backend, API, dati e automazione',
        text: 'API REST in FastAPI e webhook autenticati per Telegram e WhatsApp (Meta Cloud API, in modalità dry-run). I proprietari ricevono le notifiche su Telegram e da lì possono rispondere direttamente all’ospite. Pipeline CI/CD con GitHub Actions: lint, test, build Docker e deploy automatico su Google Cloud Run, senza chiavi salvate (OIDC).',
        items: [],
      },
      {
        title: 'Risultati misurabili',
        text: null,
        items: [
          'sezione corretta tra le prime 3 nel 100% delle 39 domande di prova, al primo posto in 37 casi su 39;',
          '286 test automatici con copertura di circa il 97%;',
          'costo di circa 0,0004 $ a risposta, con limiti di richieste per IP e tetto giornaliero di chiamate all’LLM.',
        ],
      },
    ],
  },
  'onedoc': {
    title: 'OneDoc: visualizzatore di documenti offline per Android',
    status: 'Versione 1.0.0, pubblicata su Google Play dopo test interni e chiusi',
    description: 'App Android per aprire documenti PDF, DOCX, DOC, XLSX, XLS, CSV, TXT e XML interamente offline, senza registrazione né pubblicità.',
    sections: [
      {
        title: 'Applicazione, obiettivi e funzionalità',
        text: null,
        items: [
          'libreria con scansione automatica delle cartelle scelte, ricerca, filtri e ordinamento;',
          'ricerca nel testo e nelle celle, segnalibri e ripresa automatica dalla posizione di lettura;',
          'supporto dei PDF protetti da password, temi chiaro/scuro/seppia, interfaccia in italiano, inglese e russo;',
          'apertura di PDF ed Excel da 50–100 MB in 2–3 secondi; in un foglio da 1 milione di righe le prime compaiono in circa 0,2 s.',
        ],
      },
      {
        title: 'Architettura, interfaccia, dati e integrazione API',
        text: 'MVVM + Clean Architecture con dependency injection manuale.',
        items: [
          'Interfaccia: Jetpack Compose e Material 3, con layout adattivo per schermi grandi e formato orizzontale.',
          'Lettura dei formati: parser proprietari in streaming per DOCX, XLSX e CSV, Pdfium per i PDF e Apache POI per DOC e XLS. Le righe dei fogli grandi sono lette da un file temporaneo indicizzato, per contenere l’uso di memoria.',
          'Dati: Room per libreria, cronologia e segnalibri; DataStore per le impostazioni.',
          'Integrazione: API di piattaforma Android (Intent «Apri con» / «Condividi», Storage Access Framework, FileProvider, LocaleManager). Nessuna API di rete: l’app non richiede il permesso INTERNET e i documenti restano sul dispositivo.',
        ],
      },
    ],
  },
  portfolio: {
    title: 'Portfolio Professionale — Sviluppo Software & Full-Stack',
    description: 'Sito portfolio di una pagina, in italiano e in inglese, rivolto a recruiter e aziende che vogliono valutare rapidamente esperienza, competenze e progetti. Frontend in React e backend serverless su Vercel. Testi e link sono separati dai componenti e alimentano sia il sito sia l’assistente, che resta così allineato ai contenuti pubblicati.',
    sections: [
      {
        title: 'Assistente AI e integrazione LLM',
        text: '«Elena AI», basato su Claude API, risponde alle domande dei visitatori a partire da una base di conoscenza verificata, con risposte in streaming. Confronta inoltre una descrizione di lavoro con il portfolio e ne analizza la corrispondenza.',
        items: [],
      },
      {
        title: 'Backend, API e gestione dati',
        text: 'Endpoint /api/chat su Vercel Functions, con validazione delle richieste e limiti di utilizzo tramite Upstash Redis. La chiave API resta sul server e, in produzione, l’assistente si disattiva se Redis non è configurato. Il modulo di contatto usa Formspree con validazione lato client.',
        items: [],
      },
      {
        title: 'Funzionalità',
        text: null,
        items: [
          'sezioni su esperienza, competenze, progetti, formazione e contatti, con un CV per ciascuna lingua;',
          'tema scuro responsive, navigazione da tastiera e supporto di prefers-reduced-motion;',
          'test automatici del backend e delle utility, eseguibili senza rete e senza costi API.',
        ],
      },
    ],
  },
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

export const assistant = {
  ...en.assistant,
  button: 'Chiedi a Elena AI',
  subtitle: 'Assistente intelligente del portfolio',
  status: { checking: 'Verifica…', online: 'Online', unavailable: 'Non disponibile' },
  newChat: 'Nuova conversazione',
  minimize: 'Riduci',
  close: 'Chiudi e cancella',
  greeting:
    'Ciao! Sono Elena AI, l’assistente intelligente del portfolio di Elena Kuznetsova.\n\nPosso aiutarti a scoprire le sue competenze tecniche, il percorso professionale, i progetti, la formazione e l’esperienza con l’IA e l’automazione.\n\nCosa vorresti sapere?',
  suggestions: [
    'Quali sono le competenze tecniche di Elena?',
    'Mostrami i suoi progetti di IA.',
    'Parlami del suo percorso professionale.',
    'Con quali tecnologie lavora Elena?',
    'Elena è disponibile per lavorare da remoto?',
    'Come posso contattare Elena?',
  ],
  jobButton: 'Analizza un’offerta di lavoro',
  jobHint: 'Incolla la descrizione dell’offerta e inviala.',
  jobCancel: 'Annulla',
  placeholder: 'Chiedimi qualsiasi cosa su Elena...',
  jobPlaceholder: 'Incolla qui la descrizione dell’offerta...',
  inputLabel: 'Il tuo messaggio',
  send: 'Invia',
  stop: 'Interrompi',
  typing: 'Elena AI sta scrivendo',
  copy: 'Copia la risposta',
  copied: 'Copiato',
  retry: 'Riprova',
  stopped: 'Risposta interrotta.',
  you: 'Tu',
  notice: 'Stai parlando con un’IA. Non condividere informazioni riservate.',
  privacyTitle: 'Come vengono trattati i messaggi',
  privacy:
    'I messaggi vengono inviati a un fornitore di modelli di IA (Anthropic) per generare le risposte. Questo sito non salva la conversazione: resta in questa scheda finché non la chiudi o la cancelli. Un hash del tuo indirizzo IP viene conteggiato per un massimo di un giorno per evitare abusi.',
  footer: 'Basato sull’IA · Realizzato da Elena Kuznetsova',
  errors: {
    unavailable:
      'L’assistente IA è temporaneamente non disponibile. Puoi comunque esplorare il portfolio di Elena o contattarla direttamente.',
    rate_limited: 'Hai raggiunto il limite di messaggi. Riprova più tardi.',
    busy: 'L’assistente è occupato. Riprova tra un momento.',
    too_long: 'Il messaggio è troppo lungo. Accorcialo.',
    refused: 'Non posso rispondere a questo. Chiedimi del portfolio di Elena.',
  },
  actions: {
    view_projects: 'Vedi i progetti',
    explore_skills: 'Esplora le competenze',
    view_education: 'Vedi la formazione',
    contact: 'Contatta Elena',
    download_cv: 'Scarica il CV',
    github_profile: 'Profilo GitHub',
    repo: 'GitHub: {name}',
    demo: 'Demo online: {name}',
  },
}

export const footer = {
  rights: 'Tutti i diritti riservati.',
  privacy: { label: 'Informativa sulla privacy', url: '/privacy.html#it' },
}
