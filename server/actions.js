// Белый список кнопок и ссылок. Модель называет только идентификатор,
// сам адрес всегда берётся отсюда.
import repositories from '../knowledge-base/repositories.json' with { type: 'json' }
import { experience, profile, projects, socialLinks } from '../src/data/en/index.js'
import * as italian from '../src/data/it/index.js'

export function buildActions(lang) {
  const cv = lang === 'it' ? italian.profile.cvUrl : profile.cvUrl
  const github = socialLinks.find((link) => link.type === 'github')?.url

  const actions = {
    view_projects: { url: '#projects' },
    explore_skills: { url: '#skills' },
    view_education: { url: '#education' },
    contact: { url: '#contact' },
  }
  if (cv) actions.download_cv = { url: cv }
  if (github) actions.github_profile = { url: github }

  for (const repo of repositories.repositories) {
    const name = repo.name.split(' — ')[0]
    if (repo.githubUrl) actions[`repo_${repo.id}`] = { url: repo.githubUrl, name }
    if (repo.liveUrl) actions[`demo_${repo.id}`] = { url: repo.liveUrl, name }
  }
  return actions
}

// Все адреса, которые разрешено показывать как ссылки в ответе
export function allowedUrls(actions) {
  const contacts = socialLinks.filter((link) => link.url).map((link) => link.url)
  const site = [
    ...experience.map((job) => job.website),
    ...projects
      .filter((project) => project.visible)
      .flatMap((p) => [p.githubUrl, p.liveUrl, p.telegramUrl, p.storeUrl]),
  ].filter(Boolean)
  return [...new Set([...Object.values(actions).map((action) => action.url), ...site, ...contacts])]
}

export function resolveActions(ids, actions) {
  return [...new Set(ids)]
    .filter((id) => Object.hasOwn(actions, id))
    .slice(0, 3)
    .map((id) => ({ id, ...actions[id] }))
}

const MARKER = /<<\s*actions\s*:\s*([^>]*)>>/gi
const HOLD_BACK = 60 // символов держим у себя, чтобы не отдать половину маркера или секрета

/**
 * Фильтр потока ответа: вырезает служебный маркер <<actions: ...>>
 * и останавливает ответ, если в нём появился запрещённый фрагмент.
 */
export function createOutputFilter(forbidden = []) {
  let buffer = ''
  let seen = ''
  const ids = []

  function take(final) {
    buffer = buffer.replace(MARKER, (_, list) => {
      ids.push(...list.split(',').map((id) => id.trim()))
      return ''
    })
    let cut = final ? buffer.length : Math.max(0, buffer.length - HOLD_BACK)
    const marker = buffer.indexOf('<<')
    if (!final && marker !== -1) cut = Math.min(cut, marker)
    const out = buffer.slice(0, cut)
    buffer = buffer.slice(cut)
    return final ? out.replace(/<<[\s\S]*$/, '').trimEnd() : out
  }

  return {
    ids,
    push(text) {
      buffer += text
      seen += text
      if (forbidden.some((secret) => secret && seen.includes(secret))) {
        throw new Error('blocked_output')
      }
      return take(false)
    },
    end: () => take(true),
  }
}
