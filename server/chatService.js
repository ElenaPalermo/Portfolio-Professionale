// Chat Service: связывает базу знаний, промпт, провайдера и фильтр ответа
import { allowedUrls, buildActions, createOutputFilter, resolveActions } from './actions.js'
import { buildMessages, buildSystemPrompt, FORBIDDEN_OUTPUT } from './promptBuilder.js'

export function createChatService({ provider, retrieval, config }) {
  return {
    async *reply({ messages, mode, lang }, signal) {
      const actions = buildActions(lang)
      const documents = retrieval.retrieve(messages.at(-1).content)
      const filter = createOutputFilter([...FORBIDDEN_OUTPUT, config.apiKey])

      yield { type: 'meta', allowedUrls: allowedUrls(actions) }

      const chunks = provider.stream({
        system: buildSystemPrompt(documents, actions),
        messages: buildMessages(messages, mode, lang),
        maxTokens: mode === 'job' ? config.jobMaxOutputTokens : config.maxOutputTokens,
        signal,
      })
      for await (const chunk of chunks) {
        const text = filter.push(chunk)
        if (text) yield { type: 'delta', text }
      }
      const rest = filter.end()
      if (rest) yield { type: 'delta', text: rest }

      yield { type: 'actions', actions: resolveActions(filter.ids, actions) }
      yield { type: 'done' }
    },
  }
}
