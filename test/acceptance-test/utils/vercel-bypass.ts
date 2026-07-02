import { envOr } from './env'

type CmsDeploymentTarget = 'contentful' | 'contentstack' | 'kontent'

const bypassEnvByTarget: Record<CmsDeploymentTarget, string> = {
  contentful: 'E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL',
  contentstack: 'E2E_VERCEL_PROTECTION_BYPASS_CONTENTSTACK',
  kontent: 'E2E_VERCEL_PROTECTION_BYPASS_KONTENT',
}

function normalizeOrigin(value: string): string {
  return value.trim().replace(/\/$/, '')
}

function resolveTargetFromCmsEnv(): CmsDeploymentTarget | undefined {
  const rawTarget = process.env.E2E_CMS_TARGET?.trim().toLowerCase()

  if (rawTarget === 'contentstack' || rawTarget === 'kontent' || rawTarget === 'contentful') {
    return rawTarget
  }

  return undefined
}

function resolveTargetFromBaseUrl(): CmsDeploymentTarget | undefined {
  const baseUrl = process.env.BASE_URL

  if (baseUrl == null || baseUrl.trim() === '') {
    return undefined
  }

  const normalizedBase = normalizeOrigin(baseUrl)

  if (normalizedBase === normalizeOrigin(envOr('BASE_URL_CONTENTSTACK', ''))) {
    return 'contentstack'
  }

  if (normalizedBase === normalizeOrigin(envOr('BASE_URL_KONTENT', ''))) {
    return 'kontent'
  }

  if (normalizedBase === normalizeOrigin(envOr('BASE_URL_CONTENTFUL', ''))) {
    return 'contentful'
  }

  return undefined
}

/**
 * Which CMS bypass secret to use. Matches `resolveAutomationBaseURL()` in `support/base-url.ts`:
 * `E2E_CMS_TARGET` wins over shell `BASE_URL` so CI can keep `BASE_URL` on Contentful while matrix
 * legs hit Contentstack/Kontent with the correct per-project bypass token.
 */
function resolveBypassTarget(): CmsDeploymentTarget {
  return resolveTargetFromCmsEnv() ?? resolveTargetFromBaseUrl() ?? 'contentful'
}

/**
 * Vercel Deployment Protection bypass secret (header `x-vercel-protection-bypass`).
 * Same value as “Protection Bypass for Automation” in the Vercel project settings.
 */
export function resolveVercelProtectionBypass(): string {
  const target = resolveBypassTarget()

  return envOr(
    bypassEnvByTarget[target],
    envOr('E2E_VERCEL_PROTECTION_BYPASS', envOr('VERCEL_AUTOMATION_BYPASS_SECRET', '')),
  )
}

export function vercelProtectionBypassHeaders(): Record<string, string> | undefined {
  const bypass = resolveVercelProtectionBypass()

  if (bypass === '') {
    return undefined
  }

  return {
    'x-vercel-protection-bypass': bypass,
    // Persist bypass for follow-up requests (HTML, JS, data) in the same browser context.
    'x-vercel-set-bypass-cookie': 'true',
  }
}
