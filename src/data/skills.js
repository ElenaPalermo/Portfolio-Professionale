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
      id: 'frontend',
      title: 'Frontend Development',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      items: ['Node.js', 'Express.js', 'Python', 'Django'],
    },
    {
      id: 'databases',
      title: 'Databases',
      items: ['MongoDB', 'SQL'],
    },
    {
      id: 'telegram',
      title: 'Telegram Bot Development',
      items: ['Python', 'aiogram', 'Telegram Bot API', 'asyncio'],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      items: ['Git', 'GitHub', 'VS Code', 'REST API', 'JSON', 'npm'],
    },
  ],
}
