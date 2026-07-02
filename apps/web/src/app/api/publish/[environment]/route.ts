import { NextRequest, NextResponse } from 'next/server'

import { ALGOLIA_CONFIG, ENVIRONMENT_CONFIG, isEnvironment } from '@repo/features/publish/constants'
import indexEntry from '@repo/features/publish/index-search-record'
import triggerPipeline from '@repo/features/publish/trigger-content-build'
import { IndexRecord } from '@repo/features/publish/types/search'
import { ContentstackWebhookRequest } from '@repo/features/publish/types/webhooks'

export const dynamic = 'force-dynamic'

interface RouteParams {
  params: Promise<{ environment: string }>
}

function isContentStack(): boolean {
  return false
}

export async function POST(request: NextRequest, { params }: RouteParams): Promise<NextResponse> {
  const { environment } = await params
  const record: IndexRecord = { uid: '', locale: '' }

  if (isEnvironment(environment)) {
    if (isContentStack()) {
      const data = (await request.json()) as ContentstackWebhookRequest
      if (data.event.includes('unpublish')) {
        return NextResponse.redirect(new URL(`/api/unpublish/${environment}`, request.url))
      }
    }

    const { branch, pipeline } = ENVIRONMENT_CONFIG[environment]

    triggerPipeline(pipeline, branch)
    indexEntry({ record, environment, searchConfig: ALGOLIA_CONFIG })

    return NextResponse.json({
      message: `Indexing published entry in Env: ${environment}`,
    })
  }

  console.warn("Invalid environment: '%s'", environment)
  return new NextResponse('Invalid environment', { status: 400 })
}
