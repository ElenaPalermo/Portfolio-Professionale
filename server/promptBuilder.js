import { CANARY, JOB_MATCH_PROMPT, SYSTEM_PROMPT } from './systemPrompt.js'

export function buildSystemPrompt(documents, actions) {
  const knowledge = documents
    .map((doc) => `<document id="${doc.id}">\n${JSON.stringify(doc.content)}\n</document>`)
    .join('\n')

  return `${SYSTEM_PROMPT}

Available actions: ${Object.keys(actions).join(', ')}

<knowledge_base>
${knowledge}
</knowledge_base>`
}

// Язык разбора вакансии. Итальянский интерфейс посетитель выбрал сам; английский стоит
// по умолчанию и ничего не говорит о посетителе, поэтому тогда решает язык вакансии.
function jobReplyLanguage(lang) {
  const language = lang === 'it' ? 'Italian' : 'the language the job description is written in'
  return `Write the whole reply, including every section heading, in ${language}. These instructions are in English only for you; that does not decide the reply language. Start directly with the first heading and never comment on the choice of language.`
}

export function buildMessages(messages, mode, lang) {
  if (mode !== 'job') return messages

  const last = messages.at(-1)
  // Текст вакансии не может «закрыть» свой тег и выйти за его пределы
  const description = last.content.replace(/<\/?job_description>/gi, '')
  return [
    ...messages.slice(0, -1),
    {
      role: 'user',
      content: `${JOB_MATCH_PROMPT}\n\n${jobReplyLanguage(lang)}\n\n<job_description>\n${description}\n</job_description>`,
    },
  ]
}

export const FORBIDDEN_OUTPUT = [CANARY]
