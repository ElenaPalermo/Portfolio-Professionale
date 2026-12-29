// Все настройки — из переменных окружения сервера (см. .env.example)
function number(value, fallback) {
  const parsed = Number(value)
  return value !== undefined && value !== '' && parsed >= 0 ? parsed : fallback
}

export function readConfig(env) {
  return {
    enabled: env.AI_ASSISTANT_ENABLED !== 'false',
    provider: env.AI_PROVIDER || 'anthropic',
    apiKey: env.AI_API_KEY || '',
    model: env.AI_MODEL || 'claude-haiku-5-5',
    effort: env.AI_EFFORT || 'low',
    maxOutputTokens: number(env.AI_MAX_OUTPUT_TOKENS, 600),
    jobMaxOutputTokens: number(env.AI_JOB_MAX_OUTPUT_TOKENS, 1200),
    timeoutMs: number(env.AI_TIMEOUT_MS, 25000),
    perWindow: number(env.AI_RATE_LIMIT_PER_10_MIN, 10),
    perDay: number(env.AI_RATE_LIMIT_PER_DAY, 40),
    dailyTotal: number(env.AI_DAILY_LIMIT, 200),
    maxConcurrent: number(env.AI_MAX_CONCURRENT, 5),
    upstashUrl: env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL || '',
    upstashToken: env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN || '',
    allowMemoryLimits: env.AI_ALLOW_MEMORY_LIMITS === 'true',
    allowedOrigins: (env.AI_ALLOWED_ORIGINS || '').split(',').filter(Boolean),
    isProduction: env.VERCEL_ENV === 'production',
    isServerless: Boolean(env.VERCEL),
  }
}
