import { Threshold } from 'k6/options'

// Pass/fail thresholds. All values are overridable via env so the same scripts
// can be tuned per environment without code changes. A breach makes k6 exit
// non-zero (CI-friendly).

const num = (key: string, fallback: number): number =>
  __ENV[key] !== undefined && __ENV[key] !== '' ? Number(__ENV[key]) : fallback

export const MAX_ERROR_RATE = num('MAX_ERROR_RATE', 0.02) // < 2% failed requests (UAT cold-start tolerant)
export const MIN_CHECK_RATE = num('MIN_CHECK_RATE', 0.99) // > 99% checks pass
export const PAGE_P95_MS = num('PAGE_P95_MS', 2500) // page p95 budget
export const API_P95_MS = num('API_P95_MS', 800) // API p95 budget

export const thresholds: Record<string, Threshold[]> = {
  http_req_failed: [`rate<${MAX_ERROR_RATE}`],
  checks: [`rate>${MIN_CHECK_RATE}`],
  http_req_duration: [`p(95)<${PAGE_P95_MS}`],
  page_duration: [`p(95)<${PAGE_P95_MS}`],
  api_duration: [`p(95)<${API_P95_MS}`],
}
