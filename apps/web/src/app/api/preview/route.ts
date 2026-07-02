import { cookies, draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { NextResponse } from 'next/server'

import { ENABLE_PREVIEW } from '@repo/core/config/environment'

export async function GET(request: Request): Promise<NextResponse> {
  if (!ENABLE_PREVIEW) {
    return NextResponse.json({ message: 'Preview is not enabled' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('slug')

  if (!slug || typeof slug !== 'string') {
    return NextResponse.json({ message: 'Invalid slug' }, { status: 400 })
  }

  const draft = await draftMode()
  draft.enable()

  // Override the __prerender_bypass cookie so it survives a cross-site iframe
  // (e.g. Contentful's preview pane). Next.js sets it with SameSite=Lax by
  // default, which browsers refuse to send back inside a cross-site iframe.
  const cookieStore = await cookies()
  const bypass = cookieStore.get('__prerender_bypass')
  if (bypass) {
    cookieStore.set('__prerender_bypass', bypass.value, {
      httpOnly: true,
      sameSite: 'none',
      secure: true,
      path: '/',
    })
  }

  redirect(slug)
}
