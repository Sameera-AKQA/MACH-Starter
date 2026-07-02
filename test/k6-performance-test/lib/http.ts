import http, { RefinedResponse, ResponseType } from 'k6/http'
import { Trend } from 'k6/metrics'

import { checkApi, checkPage } from './checks.ts'
import { BASE_URL, defaultHeaders } from './config.ts'

// Custom trends so page and API latency can be thresholded independently of the
// global http_req_duration metric.
const pageDuration = new Trend('page_duration', true)
const apiDuration = new Trend('api_duration', true)

type Response = RefinedResponse<ResponseType | undefined>

// Default timeout (ms) — fail fast instead of k6's 60s default
const TIMEOUT = __ENV.REQUEST_TIMEOUT ? Number(__ENV.REQUEST_TIMEOUT) : 15000

// GET an HTML page. `path` may be absolute (starts with /) or a full URL.
export function getPage(path: string, name?: string): Response {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`
  const res = http.get(url, {
    headers: defaultHeaders(),
    tags: { name: name || path, kind: 'page' },
    timeout: TIMEOUT,
  })

  pageDuration.add(res.timings.duration)
  checkPage(res, name || path)

  return res
}

// GET a JSON API endpoint.
export function getApi(path: string, name?: string): Response {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`
  const res = http.get(url, {
    headers: { ...defaultHeaders(), Accept: 'application/json' },
    tags: { name: name || path, kind: 'api' },
    timeout: TIMEOUT,
  })

  apiDuration.add(res.timings.duration)
  checkApi(res, name || path)

  return res
}
