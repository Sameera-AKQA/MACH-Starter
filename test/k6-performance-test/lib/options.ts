import { RampingArrivalRateScenario, SharedIterationsScenario, Stage } from 'k6/options'

import { thresholds } from './thresholds.ts'

// Reusable k6 scenario builders. Defaults encode the MB-136 baseline intent
// (~700 equiv/hour, capped at 50 VUs); everything is overridable via env.

const env = (key: string, fallback: string): string =>
  __ENV[key] !== undefined && __ENV[key] !== '' ? __ENV[key] : fallback
const numEnv = (key: string, fallback: number): number => Number(env(key, String(fallback)))

export const RATE = numEnv('RATE', 700) // iterations per TIME_UNIT
export const TIME_UNIT = env('TIME_UNIT', '1h') // => ~700/hour by default
export const MAX_VUS = numEnv('MAX_VUS', 50) // hard VU cap (per ticket)
export const PRE_VUS = numEnv('PRE_VUS', 20)

interface RampingArrivalRateParams {
  exec?: string
  rate?: number
  stages?: Stage[]
  maxVUs?: number
}

// Open-model arrival-rate scenario with ramp up / hold / ramp down.
export function rampingArrivalRate({
  exec,
  rate = RATE,
  stages,
  maxVUs = MAX_VUS,
}: RampingArrivalRateParams = {}): RampingArrivalRateScenario {
  return {
    executor: 'ramping-arrival-rate',
    exec,
    startRate: 0,
    timeUnit: TIME_UNIT,
    preAllocatedVUs: PRE_VUS,
    maxVUs,
    stages: stages || [
      { target: rate, duration: env('RAMP_UP', '2m') },
      { target: rate, duration: env('HOLD', '5m') },
      { target: 0, duration: env('RAMP_DOWN', '1m') },
    ],
  }
}

interface SharedIterationsParams {
  exec?: string
  iterations?: number
  vus?: number
}

// Fixed, low-volume scenario used for smoke / script validation.
export function sharedIterations({
  exec,
  iterations = 1,
  vus = 1,
}: SharedIterationsParams = {}): SharedIterationsScenario {
  return {
    executor: 'shared-iterations',
    exec,
    vus,
    iterations: numEnv('ITERATIONS', iterations),
    maxDuration: env('MAX_DURATION', '2m'),
  }
}

export { thresholds }
