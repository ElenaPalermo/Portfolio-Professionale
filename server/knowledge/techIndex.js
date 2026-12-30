// Таблица «технология → проекты». Маленькая модель путается, когда сама сверяет
// списки технологий, поэтому сервер делает это за неё из тех же данных.

// "Claude API (Anthropic)" → "Claude API", "React 19" → "React",
// "Docker / Docker Compose" → "Docker" и "Docker Compose"
function techNames(entry) {
  return entry
    .replace(/\s*\([^)]*\)/g, '')
    .split(/\s*\/\s*|\s+\+\s+/)
    .map((name) => name.replace(/\s+v?\d+(\.\d+)*$/, '').trim())
    .map((name) => (name === 'Claude' ? 'Claude API' : name))
    .filter(Boolean)
}

// projects: [{ name, url, tech }]. Записи с одним url — один и тот же проект
export function buildTechIndex(projects) {
  const names = new Map() // url → название из первой записи
  const index = {}

  for (const { name, url, tech } of projects) {
    const key = url ?? name
    if (!names.has(key)) names.set(key, name)
    const project = names.get(key)

    for (const technology of tech.flatMap(techNames)) {
      index[technology] ??= []
      if (!index[technology].includes(project)) index[technology].push(project)
    }
  }
  return index
}
