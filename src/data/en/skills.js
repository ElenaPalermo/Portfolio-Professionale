// ============================================================
//  РАЗДЕЛ TECHNICAL SKILLS
//  Категории и технологии. Чтобы добавить навык — допишите его
//  название в массив items нужной категории.
//
//  Иконка подбирается автоматически по названию
//  (см. src/components/ui/techIcons.js). Если иконки для названия
//  нет — будет показан нейтральный значок </>.
//
//  По ТЗ: никаких процентов и шкал «уровня владения».
// ============================================================

export const skills = {
  title: 'Technical Skills',

  categories: [
    {
      id: 'ai',
      title: 'AI & LLM',
      items: [
        'AI Assistants',
        'AI Agents',
        'Retrieval-Augmented Generation (RAG)',
        'LLM Integration',
        'Prompt Engineering',
        'Local AI Models',
      ],
    },
    {
      id: 'backend',
      title: 'Backend & Languages',
      items: [
        'Python',
        'FastAPI',
        'Django',
        'SQLAlchemy',
        'Pydantic',
        'aiogram',
        'JavaScript',
        'Node.js',
        'Express.js',
        'TypeScript',
        'SQL',
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      items: ['Vue.js', 'React', 'HTML5', 'CSS3'],
    },
    {
      id: 'databases',
      title: 'Databases',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
    },
    {
      id: 'devops',
      title: 'DevOps, Cloud & Tools',
      items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Google Cloud', 'Linux (WSL2)', 'Nginx'],
    },
    {
      id: 'mobile',
      title: 'Mobile',
      items: ['Kotlin (Android)'],
    },
  ],
}
