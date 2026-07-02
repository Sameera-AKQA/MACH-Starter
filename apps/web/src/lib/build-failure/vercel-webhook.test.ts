import { createHmac } from 'node:crypto'

import {
  VERCEL_DEPLOYMENT_ERROR_TYPE,
  DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS,
  buildNewRelicLogRecord,
  isBuildFailureWebhookForwardingEnabled,
  isDeploymentFailureEnvMatches,
  isVercelDeploymentErrorEvent,
  getDeploymentFailureEnvs,
  parseVercelWebhookEvent,
  verifyVercelWebhookSignature,
} from './vercel-webhook'

describe('getDeploymentFailureEnvs', () => {
  it('defaults to production and preview when unset', (): void => {
    expect(getDeploymentFailureEnvs(undefined)).toEqual(DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS)
    expect(getDeploymentFailureEnvs('')).toEqual(DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS)
    expect(getDeploymentFailureEnvs('  ')).toEqual(DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS)
  })

  it('falls back to production and preview when only commas are provided', (): void => {
    expect(getDeploymentFailureEnvs(',, ,')).toEqual(DEFAULT_DEPLOYMENT_FAILURE_NOTIFIER_ENVS)
  })

  it('parses comma-separated targets', (): void => {
    expect(getDeploymentFailureEnvs('production, preview')).toEqual(['production', 'preview'])
  })
})

describe('isBuildFailureWebhookForwardingEnabled', () => {
  it('requires literal true', (): void => {
    expect(isBuildFailureWebhookForwardingEnabled(undefined)).toBe(false)
    expect(isBuildFailureWebhookForwardingEnabled('')).toBe(false)
    expect(isBuildFailureWebhookForwardingEnabled('false')).toBe(false)
    expect(isBuildFailureWebhookForwardingEnabled('True')).toBe(false)
    expect(isBuildFailureWebhookForwardingEnabled('true')).toBe(true)
  })
})

describe('isDeploymentFailureTargetAllowed', () => {
  it('checks membership', (): void => {
    expect(isDeploymentFailureEnvMatches('production', ['production'])).toBe(true)
    expect(isDeploymentFailureEnvMatches('preview', ['production'])).toBe(false)
    expect(isDeploymentFailureEnvMatches(null, ['production'])).toBe(false)
    expect(isDeploymentFailureEnvMatches(undefined, ['production'])).toBe(false)
  })
})

describe('isVercelDeploymentErrorEvent', () => {
  it('accepts deployment.error', (): void => {
    const event = {
      id: 'e1',
      type: VERCEL_DEPLOYMENT_ERROR_TYPE,
      payload: { target: 'production' },
    }
    expect(isVercelDeploymentErrorEvent(event)).toBe(true)
  })

  it('accepts deployment.error regardless of payload target', (): void => {
    const event = {
      id: 'e1',
      type: VERCEL_DEPLOYMENT_ERROR_TYPE,
      payload: { target: null },
    }
    expect(isVercelDeploymentErrorEvent(event)).toBe(true)
  })

  it('rejects other event types', (): void => {
    const event = { id: 'e1', type: 'deployment.succeeded', payload: { target: 'production' } }
    expect(isVercelDeploymentErrorEvent(event)).toBe(false)
  })
})

describe('verifyVercelWebhookSignature', () => {
  const secret = 'test-secret'
  const body = '{"type":"deployment.error","id":"evt_1"}'

  it('returns true for a valid Vercel-style HMAC-SHA1 hex signature', (): void => {
    const signature = createHmac('sha1', secret).update(body, 'utf8').digest('hex')
    expect(verifyVercelWebhookSignature(body, secret, signature)).toBe(true)
  })

  it('returns false when the body was tampered with', (): void => {
    const signature = createHmac('sha1', secret).update(body, 'utf8').digest('hex')
    expect(verifyVercelWebhookSignature(body + ' ', secret, signature)).toBe(false)
  })

  it('returns false for wrong secret', (): void => {
    const signature = createHmac('sha1', secret).update(body, 'utf8').digest('hex')
    expect(verifyVercelWebhookSignature(body, 'other-secret', signature)).toBe(false)
  })

  it('returns false when signature header is missing', (): void => {
    expect(verifyVercelWebhookSignature(body, secret, null)).toBe(false)
  })

  it('returns false for non-hex garbage signature', (): void => {
    expect(verifyVercelWebhookSignature(body, secret, 'not-hex')).toBe(false)
  })
})

describe('buildNewRelicLogRecord', () => {
  it('flattens key fields for NRQL', (): void => {
    const event = {
      id: 'evt',
      type: VERCEL_DEPLOYMENT_ERROR_TYPE,
      createdAt: 1,
      region: 'iad1',
      payload: {
        target: 'production',
        team: { id: 'team_1' },
        project: { id: 'prj_1' },
        deployment: {
          id: 'dpl_1',
          name: 'my-app',
          url: 'my-app-abc.vercel.app',
          meta: { githubCommitSha: 'abc123' },
        },
        links: {
          deployment: 'https://vercel.com/acme/my-app/dpl_1',
          project: 'https://vercel.com/acme/my-app',
        },
      },
    }

    const record = buildNewRelicLogRecord(event, '2026-01-01T00:00:00.000Z')

    expect(record.logtype).toBe('vercel-deployment-failure')
    expect(record.deploymentId).toBe('dpl_1')
    expect(record.projectName).toBe('my-app')
    expect(record.gitCommitSha).toBe('abc123')
    expect(record.dashboardDeploymentUrl).toContain('dpl_1')
  })
})

describe('parseVercelWebhookEvent', () => {
  it('parses JSON', (): void => {
    const parsed = parseVercelWebhookEvent('{"id":"x","type":"deployment.created"}')
    expect(parsed).toEqual({ id: 'x', type: 'deployment.created' })
  })
})
