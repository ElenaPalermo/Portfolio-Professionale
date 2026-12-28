// Serverless-функция Vercel: POST /api/chat и GET /api/chat (статус)
import { createChatHandler } from '../server/chatHandler.js'

const handle = createChatHandler()

export default { fetch: (request) => handle(request) }
