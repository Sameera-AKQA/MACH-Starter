/**
 * Build Vercel branch preview origins for E2E.
 *
 * Preview host pattern (Vercel for Bitbucket):
 *   https://{project}-git-{branch-slug}.vercel.app
 *
 * Hostnames longer than 63 characters are truncated with a SHA-256 hash suffix
 * (see Vercel generated URL docs / community discussion #472).
 *
 * Repo slug: `VERCEL_GIT_REPO_SLUG` (on Vercel) or `BITBUCKET_REPO_SLUG` (in Bitbucket Pipelines).
 * Branch: `VERCEL_GIT_COMMIT_REF` or `BITBUCKET_BRANCH`.
 */
import { createHash } from 'node:crypto'

export type CmsPreviewOrigins = Readonly<{
  contentful: string
  contentstack: string
  kontent: string
}>

const defaultRepoSlug = 'akqa-mach-starter'

export function slugifyGitBranchForVercel(branch: string): string {
  return branch
    .trim()
    .toLowerCase()
    .replace(/\//g, '-')
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function resolveVercelGitRepoSlug(): string {
  return process.env.VERCEL_GIT_REPO_SLUG?.trim() || process.env.BITBUCKET_REPO_SLUG?.trim() || defaultRepoSlug
}

export function resolveGitBranchRef(): string | undefined {
  const branch = process.env.VERCEL_GIT_COMMIT_REF?.trim() || process.env.BITBUCKET_BRANCH?.trim()

  return branch === '' ? undefined : branch
}

export function isProductionBranch(branch: string): boolean {
  return branch === 'main' || branch === 'master'
}

/**
 * Vercel branch preview hostname (without scheme), including truncation when > 63 chars.
 */
export function buildVercelBranchPreviewHostname(projectName: string, branch: string): string {
  const branchSlug = slugifyGitBranchForVercel(branch)
  const deploymentName = `${projectName}-git-${branchSlug}`

  if (deploymentName.length <= 63) {
    return deploymentName
  }

  const hash = createHash('sha256').update(`git-${branch}${projectName}`).digest('hex').slice(0, 6)
  const suffix = `-${hash}`

  return `${deploymentName.slice(0, 63 - suffix.length)}${suffix}`
}

export function buildVercelBranchPreviewOrigin(projectName: string, branch: string): string {
  return `https://${buildVercelBranchPreviewHostname(projectName, branch)}.vercel.app`
}

export function buildVercelProductionOrigin(projectName: string): string {
  return `https://${projectName}.vercel.app`
}

export function buildCmsOrigins(repoSlug: string, branch: string, preview: boolean): CmsPreviewOrigins {
  const contentfulProject = `${repoSlug}-contentful`
  const contentstackProject = `${repoSlug}-contentstack`
  const kontentProject = `${repoSlug}-kontentai`

  if (preview) {
    return {
      contentful: buildVercelBranchPreviewOrigin(contentfulProject, branch),
      contentstack: buildVercelBranchPreviewOrigin(contentstackProject, branch),
      kontent: buildVercelBranchPreviewOrigin(kontentProject, branch),
    }
  }

  return {
    contentful: buildVercelProductionOrigin(contentfulProject),
    contentstack: buildVercelProductionOrigin(contentstackProject),
    kontent: buildVercelProductionOrigin(kontentProject),
  }
}

function extractPathSuffix(url: string): string {
  try {
    const pathname = new URL(url).pathname.replace(/\/$/, '')

    if (pathname === '' || pathname === '/') {
      return ''
    }

    return pathname
  } catch {
    return ''
  }
}

function resolveKontentLocalePathSuffix(): string {
  const existing = process.env.BASE_URL_KONTENT?.trim()

  if (existing != null && existing !== '') {
    const suffix = extractPathSuffix(existing)

    if (suffix !== '') {
      return suffix
    }
  }

  return '/es'
}

export function shouldUseVercelPreviewUrls(): boolean {
  const explicit = (process.env.E2E_USE_VERCEL_PREVIEW ?? '').trim().toLowerCase()

  if (explicit === '0' || explicit === 'false') {
    return false
  }

  const branch = resolveGitBranchRef()

  if (branch == null) {
    return explicit === '1' || explicit === 'true'
  }

  if (isProductionBranch(branch)) {
    return false
  }

  if (explicit === '1' || explicit === 'true') {
    return true
  }

  return process.env.CI === 'true'
}

/**
 * When running in CI on a non-production branch, fill unset `BASE_URL*` vars with Vercel preview origins.
 * Shell / CI exports always win (`override: false` in dotenv).
 */
export function applyVercelPreviewBaseUrls(): void {
  if (!shouldUseVercelPreviewUrls()) {
    return
  }

  const branch = resolveGitBranchRef()

  if (branch == null) {
    return
  }

  const repoSlug = resolveVercelGitRepoSlug()
  const origins = buildCmsOrigins(repoSlug, branch, true)
  const kontentLocalePath = resolveKontentLocalePathSuffix()

  if (process.env.BASE_URL == null || process.env.BASE_URL.trim() === '') {
    process.env.BASE_URL = origins.contentful
  }

  if (process.env.BASE_URL_CONTENTFUL == null || process.env.BASE_URL_CONTENTFUL.trim() === '') {
    process.env.BASE_URL_CONTENTFUL = origins.contentful
  }

  if (process.env.BASE_URL_CONTENTSTACK == null || process.env.BASE_URL_CONTENTSTACK.trim() === '') {
    process.env.BASE_URL_CONTENTSTACK = origins.contentstack
  }

  if (process.env.BASE_URL_KONTENT == null || process.env.BASE_URL_KONTENT.trim() === '') {
    process.env.BASE_URL_KONTENT = `${origins.kontent}${kontentLocalePath}`
  }
}
