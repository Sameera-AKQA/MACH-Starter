// Central runtime configuration, read from k6's `__ENV` (populated by run-k6.sh
// from the shell, `.env`, and `env-config/<ENV>.env`).

const env = (key: string, fallback: string): string =>
  __ENV[key] !== undefined && __ENV[key] !== '' ? __ENV[key] : fallback

export const BASE_URL: string = env('BASE_URL', 'http://localhost:3000').replace(/\/+$/, '')

// Locale path prefix. The default locale is served WITHOUT a prefix (e.g. `en`
// resolves `/`, `/news`), so the default is empty. Non-default locales use a
// prefix such as `/es` (set PATH_PREFIX).
export const PATH_PREFIX: string = env('PATH_PREFIX', '').replace(/\/+$/, '')

// Build a request path with the locale prefix applied. `path('/')` -> home.
export function path(p: string): string {
  const suffix = p === '/' ? '' : p
  return `${PATH_PREFIX}${suffix}` || '/'
}

// Think-time bounds (seconds) used between steps in a journey.
export const THINK_MIN: number = Number(env('THINK_MIN', '2'))
export const THINK_MAX: number = Number(env('THINK_MAX', '5'))

// Vercel Deployment Protection bypass secret for protected staging/preview targets.
const BYPASS_TOKEN: string = env(
  'K6_VERCEL_PROTECTION_BYPASS',
  env('E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL', env('VERCEL_AUTOMATION_BYPASS_SECRET', '')),
)

export function defaultHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent': 'k6-load-test/1.0 (+akqa-mach-starter)',
    Accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
  }

  if (BYPASS_TOKEN) {
    headers['x-vercel-protection-bypass'] = BYPASS_TOKEN
    headers['x-vercel-set-bypass-cookie'] = 'true'
  }

  return headers
}

// Random think time (seconds) within the configured bounds.
export function randomThink(): number {
  return THINK_MIN + Math.random() * Math.max(0, THINK_MAX - THINK_MIN)
}
