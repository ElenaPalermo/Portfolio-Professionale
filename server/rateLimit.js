// Счётчики запросов. В памяти — только для локальной разработки: на serverless
// каждый инстанс считает отдельно. Для публикации нужен общий счётчик (Upstash).
export function createMemoryStore(now = Date.now) {
  const counters = new Map()

  return {
    async increment(key, ttlSeconds) {
      let entry = counters.get(key)
      if (!entry || entry.expires <= now()) {
        entry = { count: 0, expires: now() + ttlSeconds * 1000 }
        counters.set(key, entry)
      }
      if (counters.size > 5000) {
        for (const [k, v] of counters) if (v.expires <= now()) counters.delete(k)
      }
      return ++entry.count
    },
  }
}

export function createUpstashStore({ url, token, fetchImpl = fetch }) {
  return {
    async increment(key, ttlSeconds) {
      const response = await fetchImpl(`${url}/pipeline`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, ttlSeconds, 'NX'],
        ]),
      })
      if (!response.ok) throw new Error('rate_limit_store_failed')
      const [incremented] = await response.json()
      return incremented.result
    },
  }
}

// Возвращает null, если можно продолжать, иначе код причины
export async function checkLimits(store, config, client, now = Date.now()) {
  const day = new Date(now).toISOString().slice(0, 10)
  const window = Math.floor(now / 600_000)

  if ((await store.increment(`ai:w:${client}:${window}`, 600)) > config.perWindow) {
    return 'rate_limited'
  }
  if ((await store.increment(`ai:d:${client}:${day}`, 86400)) > config.perDay) {
    return 'rate_limited'
  }
  if ((await store.increment(`ai:total:${day}`, 86400)) > config.dailyTotal) {
    return 'daily_limit'
  }
  return null
}
