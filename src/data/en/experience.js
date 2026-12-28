// Раздел Experience. Текст и даты — по CV (public/cv/resume-it.pdf), добавлять от себя нельзя.
// Порядок в массиве = порядок на странице.

export const experienceSection = {
  title: 'Experience',
  status: 'Currently freelance',
  labels: { sector: 'Sector', website: 'Website', tech: 'Technologies' },
}

export const experience = [
  {
    id: 'ac-alliance',
    company: 'AC Alliance',
    role: 'Web Developer — Freelance, remote',
    period: 'Dec 2024 – Nov 2026',
    location: 'Saint Petersburg, Russia (remote)',
    sector: null,
    website: 'https://www.ac-alliance.ru/',
    items: [
      {
        title: null,
        text: 'Development and maintenance of the corporate website, supporting its functionality and operational continuity.',
      },
      {
        title: null,
        text: 'Implementation and customisation of frontend and backend features using JavaScript and CMS-based solutions.',
      },
      {
        title: null,
        text: 'Content management, routine and corrective maintenance, and technical administration of the site.',
      },
      {
        title: null,
        text: 'Bug analysis and fixing, stability monitoring and performance optimisation.',
      },
      {
        title: null,
        text: 'Ongoing technical support to keep the platform reliable.',
      },
    ],
    tech: [
      'HTML',
      'CSS',
      'JavaScript',
      'CMS',
      'Backend development',
    ],
  },
  {
    id: 'egt',
    company: 'EGT Informatica',
    role: 'Web Developer — Part-time',
    period: 'Mar 2020 – Nov 2023',
    location: null,
    sector: 'IT support and computer services',
    website: 'https://www.comporatech.com/',
    items: [
      {
        title: 'Company website',
        text: 'development, updating and optimisation of the service pages (PC repair, technical support, maintenance contracts) and of the quote and booking request flows.',
      },
      {
        title: 'Client portal and ticketing',
        text: 'design and management of the private area for tracking repairs, opening support tickets and viewing invoices and service history.',
      },
      {
        title: 'Integrations and internal automation',
        text: 'integration of the website with CRM, management software, warehouse and communication channels (WhatsApp, Telegram, telephony); development of internal dashboards and operational reporting.',
      },
      {
        title: 'Infrastructure and security',
        text: 'management of hosting, SSL certificates, backups, updates, anti-bot protection and support for internal web services.',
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
      'Backend development',
    ],
  },
]
