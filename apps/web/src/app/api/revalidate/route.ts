import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

import { ENABLE_PREVIEW } from '@repo/core/config/environment'

export function GET(request: Request): NextResponse {
  if (!ENABLE_PREVIEW) {
    return NextResponse.json({ message: 'Preview is not enabled' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const pathname = searchParams.get('pathname')

  if (!pathname) {
    return NextResponse.json({ message: 'Missing pathname' }, { status: 400 })
  }

  revalidatePath(pathname)

  return NextResponse.json({ revalidated: true, pathname })
}
