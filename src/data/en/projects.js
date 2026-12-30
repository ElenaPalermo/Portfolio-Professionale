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
//  КАК ДОБАВИТЬ СКРИНШОТ: положите файл в src/assets/images/projects/
//  (.webp или .jpg, 1280×800, без личных данных), импортируйте его в
//  data/images.js и опишите здесь, что на картинке, в поле imageAlt.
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
    details: 'Project details',
    status: 'Project status',
    period: 'Development period',
    telegram: 'Telegram bot',
    store: 'Google Play',
    liveDemo: 'Live Demo',
    github: 'GitHub Repository',
  },
}

// Первые три проекта — дословно по CV. Ниже — проекты, которых в CV нет: они скрыты
// (visible: false); чтобы вернуть карточку, поставьте true.
export const projects = [
  {
    id: 'process-progress',
    title: 'Process Progress: corporate web platform for an automation and AI software house',
    status: 'MVP completed, under technical verification in a closed environment with fictitious data',
    period: 'November 2026 – ongoing',
    note: 'Private repository; architecture and code excerpts available on request during an interview.',
    description: 'Web platform for a software house specialising in process automation, AI agents and on-premise LLM solutions, aimed at companies that are potential clients. It presents complex services clearly and collects contact requests securely. The architecture is split into isolated zones: the frontend communicates only through the API, while database and cache stay on an internal network that is not exposed.',
    sections: [
      {
        title: 'Artificial intelligence',
        text: 'Infrastructure ready for the planned developments (AI consultant, agent demos and RAG knowledge base), with PostgreSQL + pgvector already in the stack. These features are not part of the MVP. AI-assisted development (Claude Code) under my direction, from requirements to the review of every stage.',
        items: [],
      },
      {
        title: 'Backend, API, data and automation',
        text: 'Versioned REST API in FastAPI with server-side validation, anti-spam protection and multi-level rate limiting. Notification queue with a separate SMTP sending service, versioned migrations with Alembic and data retention with configurable expiry. Backups, monitoring and TLS certificate renewal are automated.',
        items: [],
      },
      {
        title: 'Features and results',
        text: null,
        items: [
          'multi-page site with five service areas, light/dark theme and WCAG 2.2 AA compliant design;',
          'automatic blocking of the production build when unapproved texts are present;',
          'encrypted daily backups with automatic restore verification;',
          'containers without root privileges, reproducible builds and access logs without IP addresses.',
        ],
      },
    ],
    tech: [
      'TypeScript',
      'Next.js 16',
      'React 19',
      'Tailwind CSS 4',
      'Python 3.12',
      'FastAPI',
      'Pydantic v2',
      'SQLAlchemy 2 (async)',
      'Alembic',
      'PostgreSQL 17 + pgvector',
      'Redis 8',
      'Docker / Docker Compose',
      'Nginx',
      'WireGuard',
      'Let’s Encrypt',
      'GnuPG',
      'pytest',
      'Ruff',
      'ESLint',
    ],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: 'https://github.com/ElenaPalermo/process-progress-showcase',
    liveUrl: null,
    telegramUrl: null,
    storeUrl: null,
    visible: true,
  },
  {
    id: 'casa-sole-palermo',
    title: 'Casa Sole Palermo: omnichannel FAQ assistant (RAG + LLM) for a B&B',
    status: 'Completed and online (demonstration project for a fictional B&B)',
    period: 'December 2026',
    note: null,
    description: 'Virtual assistant that answers guests’ recurring questions in Italian and English and lightens the owners’ workload, passing unanswered questions to them. The hexagonal architecture (Ports & Adapters) uses a single core for the website chat, Telegram and WhatsApp, so a new channel can be added without changing the central logic.',
    sections: [
      {
        title: 'AI assistant, LLM and RAG pipeline',
        text: 'Answers generated with Claude Haiku using only the house guide, with sources always shown.',
        items: [
          'multilingual embeddings run locally and cosine similarity search, with a threshold calibrated on test questions;',
          'conversation memory for follow-up questions;',
          'hand-off to the owners when the guide does not contain the answer;',
          'automatic fallback to a Mock provider if the API is unavailable.',
        ],
      },
      {
        title: 'Backend, API, data and automation',
        text: 'REST API in FastAPI and authenticated webhooks for Telegram and WhatsApp (Meta Cloud API, in dry-run mode). The owners receive notifications on Telegram and can reply to the guest directly from there. CI/CD pipeline with GitHub Actions: lint, test, Docker build and automatic deploy to Google Cloud Run, without stored keys (OIDC).',
        items: [],
      },
      {
        title: 'Measurable results',
        text: null,
        items: [
          'correct section within the top 3 in 100% of 39 test questions, first place in 37 cases out of 39;',
          '286 automated tests with about 97% coverage;',
          'cost of about $0.0004 per answer, with per-IP request limits and a daily cap on LLM calls.',
        ],
      },
    ],
    tech: [
      'Python 3.12',
      'FastAPI',
      'Pydantic v2',
      'Claude API (Anthropic)',
      'RAG',
      'fastembed (multilingual MiniLM, ONNX)',
      'NumPy',
      'Telegram Bot API',
      'WhatsApp Cloud API',
      'HTML/CSS/JavaScript',
      'Docker / Docker Compose',
      'Google Cloud Run',
      'Secret Manager',
      'GitHub Actions',
      'pytest',
      'Ruff',
    ],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: 'https://github.com/ElenaPalermo/casa-sole-palermo',
    liveUrl: 'https://casa-sole-palermo-xtwois7nta-ew.a.run.app',
    telegramUrl: 'https://t.me/CasaSolePalermoBot',
    storeUrl: null,
    visible: true,
  },
  {
    id: 'onedoc',
    title: 'OneDoc: offline document viewer for Android',
    status: 'Version 1.0.0, published on Google Play after internal and closed testing',
    period: null,
    note: null,
    description: 'Android app for opening PDF, DOCX, DOC, XLSX, XLS, CSV, TXT and XML documents entirely offline, with no registration and no ads.',
    sections: [
      {
        title: 'Application, goals and features',
        text: null,
        items: [
          'library with automatic scanning of the chosen folders, search, filters and sorting;',
          'search in text and cells, bookmarks and automatic resume from the reading position;',
          'support for password-protected PDFs, light/dark/sepia themes, interface in Italian, English and Russian;',
          'PDF and Excel files of 50–100 MB open in 2–3 seconds; in a sheet with 1 million rows the first ones appear in about 0.2 s.',
        ],
      },
      {
        title: 'Architecture, interface, data and API integration',
        text: 'MVVM + Clean Architecture with manual dependency injection.',
        items: [
          'Interface: Jetpack Compose and Material 3, with an adaptive layout for large screens and landscape orientation.',
          'Format reading: custom streaming parsers for DOCX, XLSX and CSV, Pdfium for PDF and Apache POI for DOC and XLS. Rows of large sheets are read from an indexed temporary file to limit memory use.',
          'Data: Room for library, history and bookmarks; DataStore for settings.',
          'Integration: Android platform APIs (“Open with” / “Share” intents, Storage Access Framework, FileProvider, LocaleManager). No network APIs: the app does not request the INTERNET permission and documents stay on the device.',
        ],
      },
    ],
    tech: [
      'Kotlin',
      'Android (minSdk 26, targetSdk 37)',
      'Jetpack Compose',
      'Material 3',
      'Coroutines and Flow',
      'Room',
      'DataStore',
      'Navigation Compose',
      'Storage Access Framework',
      'Pdfium',
      'Apache POI',
      'Gradle',
      'R8',
      'Baseline Profile',
    ],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: 'https://github.com/ElenaPalermo/OneDoc',
    liveUrl: null,
    telegramUrl: null,
    storeUrl: 'https://play.google.com/store/apps/details?id=io.doccraftstudio.onedoc',
    visible: true,
  },
  {
    id: 'portfolio',
    title: 'Professional Portfolio — Software & Full-Stack Development',
    status: null,
    period: null,
    note: null,
    description: 'Single-page portfolio in Italian and English for recruiters and companies to quickly assess experience, skills and projects. React frontend and serverless backend on Vercel. Text and links are separated from components and power both the website and assistant, keeping them aligned with published content.',
    sections: [
      {
        title: 'AI assistant and LLM integration',
        text: '“Elena AI”, powered by the Claude API, answers visitors’ questions from a verified knowledge base, with streamed responses. It also compares a job description against the portfolio and analyzes the match.',
        items: [],
      },
      {
        title: 'Backend, APIs and data management',
        text: '/api/chat endpoint on Vercel Functions with request validation and rate limits via Upstash Redis. The API key remains on the server; in production, the assistant is disabled if Redis is not configured. The contact form uses Formspree with client-side validation.',
        items: [],
      },
      {
        title: 'Features',
        text: null,
        items: [
          'experience, skills, projects, education and contact sections, with one CV per language;',
          'responsive dark theme, keyboard navigation and prefers-reduced-motion support;',
          'automated backend and utility tests that run offline without API costs.',
        ],
      },
    ],
    tech: [
      'JavaScript (ES6+)',
      'React 19',
      'Vite',
      'CSS Modules',
      'Node.js',
      'Vercel Functions',
      'Claude API (@anthropic-ai/sdk)',
      'Upstash Redis',
      'Formspree',
      'node:test',
      'oxlint',
    ],
    features: [],
    image: null,
    imageAlt: '',
    githubUrl: 'https://github.com/ElenaPalermo/Portfolio-Professionale',
    liveUrl: 'https://elena-kuznetsova-portfolio.vercel.app',
    telegramUrl: null,
    storeUrl: null,
    visible: true,
  },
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
    visible: false,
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
    visible: false,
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
    visible: false,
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
    visible: false,
  },
]
