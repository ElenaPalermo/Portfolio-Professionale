import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { chatApiPlugin } from './server/viteApiPlugin.js'

// Соцсетям нужен полный адрес картинки превью. Vercel передаёт домен сайта
// в переменной VERCEL_PROJECT_PRODUCTION_URL — подставляем его при сборке.
// Локально переменной нет, и index.html остаётся как есть.
function absoluteSocialUrls() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL

  return {
    name: 'absolute-social-urls',
    transformIndexHtml(html) {
      if (!host) return html
      const site = `https://${host}`

      return {
        html: html.replaceAll('content="/og-image.png"', `content="${site}/og-image.png"`),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: `${site}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${site}/` }, injectTo: 'head' },
        ],
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), absoluteSocialUrls(), chatApiPlugin()],
})
