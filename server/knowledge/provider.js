// Knowledge Provider: собирает базу знаний из тех же файлов, что и сайт,
// плюс knowledge-base/*.json для того, чего на сайте нет.
// В объект попадают только перечисленные здесь поля — это и есть фильтр
// приватных данных. Позже этот файл можно заменить на векторный поиск.
import faq from '../../knowledge-base/faq.json' with { type: 'json' }
import repositories from '../../knowledge-base/repositories.json' with { type: 'json' }
import * as site from '../../src/data/en/index.js'
import { buildTechIndex } from './techIndex.js'

export function createKnowledgeProvider() {
  const { profile, about, experience, skills, education, projects, socialLinks } = site

  // Сначала проекты сайта: их названия попадают в таблицу технологий
  const techIndex = buildTechIndex([
    ...projects
      .filter((project) => project.visible)
      .map(({ title, githubUrl, tech }) => ({ name: title, url: githubUrl, tech })),
    ...repositories.repositories.map(({ name, githubUrl, technologies }) => ({
      name,
      url: githubUrl,
      tech: technologies,
    })),
  ])

  const documents = [
    {
      id: 'profile',
      content: {
        name: profile.name,
        role: [profile.role, ...profile.specializations].join(' · '),
        location: profile.location,
        workFormat: profile.workFormat,
      },
    },
    { id: 'about', content: { paragraphs: about.paragraphs, facts: about.highlights } },
    { id: 'experience', content: experience },
    {
      id: 'skills',
      content: skills.categories.map(({ title, items }) => ({ title, items })),
    },
    {
      id: 'education',
      content: education.map(({ title, school, schoolType, period, description }) => ({
        title,
        school,
        schoolType,
        period,
        description,
      })),
    },
    { id: 'github_repositories', content: repositories.repositories },
    {
      id: 'website_project_summaries',
      content: projects
        .filter((project) => project.visible)
        .map(({ id, title, status, period, note, description, sections, tech, ...rest }) => ({
          id,
          title,
          status,
          period,
          note,
          description,
          sections,
          tech,
          links: [rest.githubUrl, rest.liveUrl, rest.telegramUrl, rest.storeUrl].filter(Boolean),
        })),
    },
    {
      id: 'contact',
      content: {
        links: socialLinks.filter((link) => link.url).map(({ label, url }) => ({ label, url })),
        form: 'Contact form in the Contact section of this website',
      },
    },
    { id: 'faq', content: faq },
    { id: 'technology_index', content: techIndex },
  ]

  return { getDocuments: () => documents }
}
