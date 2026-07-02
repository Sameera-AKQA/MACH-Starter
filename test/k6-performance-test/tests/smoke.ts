import { Options } from 'k6/options'

import { getApi } from '../lib/http.ts'
import { sharedIterations, thresholds } from '../lib/options.ts'
import { browseNews } from './journeys/browse-news.ts'
import { contact } from './journeys/contact.ts'

// Smoke / script validation: runs every journey and the API once with 1 VU.
// Fast way to confirm scripts load, the Vercel bypass works, and checks pass
// before launching a full baseline.

export const options: Options = {
  scenarios: {
    smoke_browse_news: sharedIterations({ exec: 'smokeBrowseNews' }),
    smoke_contact: sharedIterations({ exec: 'smokeContact' }),
    smoke_api: sharedIterations({ exec: 'smokeApi' }),
  },
  thresholds,
}

export function smokeBrowseNews(): void {
  browseNews()
}

export function smokeContact(): void {
  contact()
}

export function smokeApi(): void {
  getApi('/api/status', 'api-status')
}
