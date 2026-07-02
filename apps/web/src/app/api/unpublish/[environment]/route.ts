import { NextRequest, NextResponse } from 'next/server'

import { ALGOLIA_CONFIG, ENVIRONMENT_CONFIG, isEnvironment } from '@repo/features/publish/constants'
import { removeUnpublishedFromIndex } from '@repo/features/publish/remove-unpublished-from-index'
import triggerPipeline from '@repo/features/publish/trigger-content-build'
import { IndexRecord } from '@repo/features/publish/types/search'

export const dynamic = 'force-dynamic'

interface RouteParams {
  params: Promise<{ environment: string }>
}

export async function POST(_request: NextRequest, { params }: RouteParams): Promise<NextResponse> {
  const { environment } = await params

  try {
    const record: IndexRecord = { uid: '', locale: '' }

    if (isEnvironment(environment)) {
      const { branch, pipeline } = ENVIRONMENT_CONFIG[environment]

      triggerPipeline(pipeline, branch)
      await removeUnpublishedFromIndex({ record, searchConfig: ALGOLIA_CONFIG })

      return NextResponse.json({
        message: `Unpublishing entry for Env: ${environment}`,
      })
    }

    console.warn("Invalid environment: '%s'", environment)
    return new NextResponse('Invalid environment', { status: 400 })
  } catch (error) {
    console.warn('Failed to remove unpublished from index:', error)
    return new NextResponse('Failed to unpublish', { status: 500 })
  }
}
