// Локальная замена Vercel: отдаёт /api/chat в `npm run dev` и `npm run preview`
import { Readable } from 'node:stream'
import { loadEnv } from 'vite'
import { createChatHandler } from './chatHandler.js'

export function chatApiPlugin() {
  let env

  function mount(server) {
    const handle = createChatHandler({ env })

    server.middlewares.use('/api/chat', async (req, res) => {
      const abort = new AbortController()
      res.on('close', () => abort.abort())
      const hasBody = req.method === 'POST'
      const request = new Request(`http://${req.headers.host}/api/chat`, {
        method: req.method,
        headers: Object.entries(req.headers).filter(([name]) => !name.startsWith(':')),
        body: hasBody ? Readable.toWeb(req) : undefined,
        duplex: hasBody ? 'half' : undefined,
        signal: abort.signal,
      })
      const response = await handle(request)
      res.writeHead(response.status, Object.fromEntries(response.headers))
      if (response.body) Readable.fromWeb(response.body).pipe(res)
      else res.end()
    })
  }

  return {
    name: 'chat-api',
    config(_, { mode }) {
      // Переменные без префикса VITE_ остаются на сервере и не попадают в браузер
      env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
    },
    configureServer: mount,
    configurePreviewServer: mount,
  }
}
