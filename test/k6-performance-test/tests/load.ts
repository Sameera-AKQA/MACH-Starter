import { Options, Stage } from 'k6/options'

import { rampingArrivalRate, thresholds, RATE } from '../lib/options.ts'
import { browseNews } from './journeys/browse-news.ts'
import { contact } from './journeys/contact.ts'

// Heavier load profile for stress / headroom checks. Ramps above the baseline
// rate to ~2x. Override RATE / MAX_VUS / durations via env. Keep within agreed
// limits for the target environment.

const BROWSE_WEIGHT = Number(__ENV.BROWSE_WEIGHT || 0.6)
const PEAK = Number(__ENV.PEAK_RATE || RATE * 2)

const stages: Stage[] = [
  { target: RATE, duration: __ENV.RAMP_UP || '2m' },
  { target: PEAK, duration: __ENV.RAMP_PEAK || '3m' },
  { target: PEAK, duration: __ENV.HOLD || '5m' },
  { target: 0, duration: __ENV.RAMP_DOWN || '1m' },
]

export const options: Options = {
  scenarios: {
    load: rampingArrivalRate({ exec: 'journey', stages }),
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
