import { loadAutomationEnvProfile } from '../utils/load-env-profile'

loadAutomationEnvProfile()

const truthyEnv = ['1', 'true', 'yes'].includes((process.env.PLAYWRIGHT_START_WEBSERVER ?? '').toLowerCase())

const dedicatedPort =
  process.env.PLAYWRIGHT_WEB_SERVER_PORT != null && process.env.PLAYWRIGHT_WEB_SERVER_PORT.trim() !== ''
    ? process.env.PLAYWRIGHT_WEB_SERVER_PORT.trim()
    : '4173'

export type CmsDeploymentTarget = 'contentful' | 'contentstack' | 'kontent'

const cmsBaseUrlEnvKey: Record<CmsDeploymentTarget, string> = {
  contentful: 'BASE_URL_CONTENTFUL',
  contentstack: 'BASE_URL_CONTENTSTACK',
  kontent: 'BASE_URL_KONTENT',
}

function normalizeOrigin(value: string): string {
  return value.trim().replace(/\/$/, '')
}

/**
 * Spawn `next dev` for E2E when explicitly requested **and** `BASE_URL` is not overriding the target origin.
 */
export function usePlaywrightManagedWebServer(): boolean {
  return truthyEnv && (process.env.BASE_URL == null || process.env.BASE_URL.trim() === '')
}

/**
 * Dedicated port Playwright waits on when **`usePlaywrightManagedWebServer`** is enabled.
 */
export function playwrightDedicatedServerPort(): string {
  return dedicatedPort
}

export function resolveCmsDeploymentBaseURL(target: CmsDeploymentTarget): string | undefined {
  const key = cmsBaseUrlEnvKey[target]
  const value = process.env[key]

  if (value == null || value.trim() === '') {
    return undefined
  }

  return normalizeOrigin(value)
}

function resolveCmsTargetBaseURL(): string | undefined {
  const target = process.env.E2E_CMS_TARGET?.trim().toLowerCase()

  if (target == null || target === '') {
    return undefined
  }

  if (target !== 'contentful' && target !== 'contentstack' && target !== 'kontent') {
    throw new Error(`Invalid E2E_CMS_TARGET "${target}". Expected contentful, contentstack, or kontent.`)
  }

  const cmsBaseUrl = resolveCmsDeploymentBaseURL(target)

  if (cmsBaseUrl == null) {
    throw new Error(`E2E_CMS_TARGET=${target} but ${cmsBaseUrlEnvKey[target]} is unset. See env-config/{ENV}.env.`)
  }

  return cmsBaseUrl
}

/**
 * Origin Playwright resolves relative navigations against. Matches **`playwright.config.ts`** **`use.baseURL`**.
 */
export function resolveAutomationBaseURL(): string {
  const cmsTargetBaseUrl = resolveCmsTargetBaseURL()

  if (cmsTargetBaseUrl != null) {
    return cmsTargetBaseUrl
  }

  if (process.env.BASE_URL != null && process.env.BASE_URL.trim() !== '') {
    return normalizeOrigin(process.env.BASE_URL)
  }

  if (truthyEnv) {
    return `http://127.0.0.1:${dedicatedPort}`
  }

  return 'http://127.0.0.1:3000'
}

/**
 * Join a path to a base URL that may include a locale prefix (e.g. `https://host/es` + `/contact-us`).
 */
export function buildAutomationTargetUrl(base: string, path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const baseWithSlash = base.endsWith('/') ? base : `${base}/`
  const baseUrl = new URL(baseWithSlash)
  const basePath = baseUrl.pathname.replace(/\/$/, '')

  if (basePath !== '' && basePath !== '/') {
    const combinedPath = `${basePath}${normalizedPath}`.replace(/\/{2,}/g, '/')

    return `${baseUrl.origin}${combinedPath}${baseUrl.search}${baseUrl.hash}`
  }

  return new URL(normalizedPath, baseUrl).toString()
}
