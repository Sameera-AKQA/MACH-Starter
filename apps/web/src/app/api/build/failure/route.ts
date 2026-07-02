import { NextRequest, NextResponse } from 'next/server'

import {
  VERCEL_WEBHOOK_SECRET,
  NEW_RELIC_LICENSE_KEY,
  BUILD_FAILURE_WEBHOOK_ENABLED,
  BUILD_FAILURE_DEPLOYMENT_ENVS,
} from '@repo/core/config/environment'

import { sendDeploymentFailureLogToNewRelic } from '@app/lib/build-failure/new-relic-log-ingest'
import {
  buildNewRelicLogRecord,
  isBuildFailureWebhookForwardingEnabled,
  isDeploymentFailureEnvMatches,
  isVercelDeploymentErrorEvent,
  getDeploymentFailureEnvs,
  parseVercelWebhookEvent,
  verifyVercelWebhookSignature,
} from '@app/lib/build-failure/vercel-webhook'

export const dynamic = 'force-dynamic'

const VERCEL_SIGNATURE_HEADER = 'x-vercel-signature'

function getErrorResponse(status: number, message: string): NextResponse {
  return NextResponse.json({ ok: false, error: message }, { status })
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!VERCEL_WEBHOOK_SECRET) {
    return getErrorResponse(500, 'server_misconfiguration_missing_vercel_webhook_secret')
  }

  const rawBody = await request.text()
  const signatureHeader = request.headers.get(VERCEL_SIGNATURE_HEADER)

  if (!verifyVercelWebhookSignature(rawBody, VERCEL_WEBHOOK_SECRET, signatureHeader)) {
    return getErrorResponse(403, 'invalid_signature')
  }

  if (!NEW_RELIC_LICENSE_KEY) {
    return getErrorResponse(500, 'server_misconfiguration_missing_new_relic_license_key')
  }

  if (!isBuildFailureWebhookForwardingEnabled(BUILD_FAILURE_WEBHOOK_ENABLED)) {
    return NextResponse.json({ ok: true, ignored: true }, { status: 200 })
  }

  try {
    const parsed: unknown = parseVercelWebhookEvent(rawBody)

    if (!isVercelDeploymentErrorEvent(parsed)) {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 })
    }

    const deploymentFailureEnvs = getDeploymentFailureEnvs(BUILD_FAILURE_DEPLOYMENT_ENVS)

    if (!isDeploymentFailureEnvMatches(parsed.payload?.target, deploymentFailureEnvs)) {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 })
    }

    const record = buildNewRelicLogRecord(parsed, new Date().toISOString())
    const ingest = await sendDeploymentFailureLogToNewRelic(
      record,
      NEW_RELIC_LICENSE_KEY,
      process.env.NEW_RELIC_LOG_API_URL,
    )

    if (ingest !== true) {
      console.error('New Relic log ingest failed', ingest.status, ingest.body)

      return getErrorResponse(502, 'new_relic_ingest_failed')
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch {
    return getErrorResponse(400, 'invalid_json')
  }
}
