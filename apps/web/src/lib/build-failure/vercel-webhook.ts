import { createHmac, timingSafeEqual } from 'node:crypto'

export const VERCEL_DEPLOYMENT_ERROR_TYPE = 'deployment.error'
export interface VercelDeploymentErrorPayload {
  target?: string | null
  deployment?: {
    id?: string
    name?: string
    url?: string
    meta?: Record<string, string | undefined>
  }
  project?: { id?: string }
  links?: { deployment?: string; project?: string }
  team?: { id?: string }
}

export interface VercelWebhookEvent {
  id: string
  type: string
  createdAt?: number
  region?: string
  payload?: VercelDeploymentErrorPayload
}

export function verifyVercelWebhookSignature(rawBody: string, secret: string, signatureHeader: string | null): boolean {
  if (!signatureHeader || !secret) {
    return false
  }

  const expectedHex = createHmac('sha1', secret).update(rawBody, 'utf8').digest('hex')

  if (signatureHeader.length !== expectedHex.length) {
    return false
  }

  try {
    const expected = Buffer.from(expectedHex, 'hex')
    const received = Buffer.from(signatureHeader, 'hex')

    if (expected.length !== received.length) {
      return false
    }

    return timingSafeEqual(expected, received)
  } catch {
    return false
  }
}

export function parseVercelWebhookEvent(raw: string): unknown {
  return JSON.parse(raw) as unknown
}

export const DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS = ['production', 'preview'] as const satisfies string[]

/**
 * Deployment environments that may be forwarded when `BUILD_FAILURE_WEBHOOK_ENABLED` is true.
 * Defaults to production and previer when unset or empty (comma-separated, trimmed).
 */
export function getDeploymentFailureEnvs(raw: string | undefined): string[] {
  if (raw === undefined || raw.trim() === '') {
    return DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS
  }

  const parsed = raw
    .split(',')
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0)

  return parsed.length ? parsed : DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS
}

/** `BUILD_FAILURE_WEBHOOK_ENABLED` must be the literal `"true"` to ingest to New Relic. */
export function isBuildFailureWebhookForwardingEnabled(envValue: string | undefined): boolean {
  return envValue === 'true'
}

export function isDeploymentFailureEnvMatches(env: unknown, allowedEnvs: string[]): boolean {
  return typeof env === 'string' ? allowedEnvs.includes(env) : false
}

export function isVercelDeploymentErrorEvent(event: unknown): event is VercelWebhookEvent {
  if (typeof event !== 'object' || event === null) {
    return false
  }

  const e = event as { type?: unknown }

  return e.type === VERCEL_DEPLOYMENT_ERROR_TYPE
}

export function buildNewRelicLogRecord(
  event: VercelWebhookEvent,
  receivedAtIso: string,
): Record<string, string | number | undefined | null> {
  const p = event.payload
  const deployment = p?.deployment
  const meta = deployment?.meta ?? {}

  return {
    logtype: 'vercel-deployment-failure',
    message: 'Vercel deployment failed',
    vercelEventId: event.id,
    vercelEventType: event.type,
    vercelCreatedAt: event.createdAt,
    vercelRegion: event.region,
    receivedAt: receivedAtIso,
    deploymentTarget: p?.target ?? null,
    deploymentId: deployment?.id,
    projectName: deployment?.name,
    deploymentUrl: deployment?.url,
    projectId: p?.project?.id,
    dashboardDeploymentUrl: p?.links?.deployment,
    dashboardProjectUrl: p?.links?.project,
    teamId: p?.team?.id,
    gitCommitSha: meta.githubCommitSha ?? meta.gitCommitSha,
    gitCommitRef: meta.githubCommitRef ?? meta.gitCommitRef,
    gitCommitMessage: meta.githubCommitMessage ?? meta.gitCommitMessage,
    gitCommitAuthorLogin: meta.githubCommitAuthorLogin,
    gitCommitOrg: meta.githubCommitOrg,
    gitCommitRepo: meta.githubCommitRepo,
  }
}
