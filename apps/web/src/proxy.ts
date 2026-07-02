/**
 * Next.js 16+ edge entry (formerly `middleware.ts`). Handles locale detection and
 * prefix routing via next-intl; keep matchers aligned with static assets and `/api/*`.
 */
import createIntlMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'

import { routing } from './lib/i18n/routing'

const intlMiddleware = createIntlMiddleware(routing)

export default function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl

  // Skip proxy for static files and API routes
  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.includes('.')) {
    return NextResponse.next()
  }

  // Inject live_preview hash as a request header so server components (including
  // not-found.tsx, which cannot receive searchParams props) can read it via headers().
  const livePreviewHash = request.nextUrl.searchParams.get('live_preview')
  if (livePreviewHash) {
    const headers = new Headers({ ...request.headers, 'x-live-preview-hash': livePreviewHash })
    const modifiedRequest = new NextRequest(request.url, {
      headers,
      method: request.method,
    })
    return intlMiddleware(modifiedRequest)
  }

  // Handle i18n routing via next-intl
  return intlMiddleware(request)
}

export const config = {
  matcher: [
    // Match all paths except static files and API routes
    '/((?!_next|api|.*\\..*).*)',
  ],
}
