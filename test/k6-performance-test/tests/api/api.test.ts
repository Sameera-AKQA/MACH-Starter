import { sleep } from 'k6'
import { Options } from 'k6/options'

import { getApi } from '../../lib/http.ts'
import { rampingArrivalRate, thresholds, RATE } from '../../lib/options.ts'

// API load test — read-only endpoints only (no POST/side-effecting routes such
// as forms, revalidate or publish/unpublish).

export const options: Options = {
  scenarios: {
    api: rampingArrivalRate({ exec: 'apiJourney', rate: RATE }),
  },
  thresholds,
}

export function apiJourney(): void {
  // TODO: replace with a real api call
  getApi('/api/status', 'api-status')
  sleep(1)
}
