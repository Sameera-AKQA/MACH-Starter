import { Options } from 'k6/options'

import { rampingArrivalRate, thresholds } from '../lib/options.ts'
import { browseNews } from './journeys/browse-news.ts'
import { contact } from './journeys/contact.ts'

// Baseline load profile (MB-136): ~700 equiv/hour, capped at 50 VUs.
// A single arrival-rate scenario keeps the VU cap meaningful; each iteration
// picks a journey by weight so both are exercised under realistic mix.
// Per-step metrics remain visible via request `name` tags.

const BROWSE_WEIGHT = Number(__ENV.BROWSE_WEIGHT || 0.6)

export const options: Options = {
  scenarios: {
    baseline: rampingArrivalRate({ exec: 'journey' }),
  },
  thresholds,
}

export function journey(): void {
  if (Math.random() < BROWSE_WEIGHT) {
    browseNews()
  } else {
    contact()
  }
}
