import { Metadata } from 'next'
import { cookies, draftMode, headers } from 'next/headers'

import { DEFAULT_LOCALE } from '@repo/core/config/locales'
import { stripUndefined } from '@repo/core/utils/general'

import NotFound from '@repo/ui/components/organisms/not-found/NotFound'

import { contentAdapter } from '@app/lib/config/content'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
}

async function getLocaleFromRequest(): Promise<string> {
  const cookieStore = await cookies()
  const localeCookie = cookieStore.get('NEXT_LOCALE')
  if (localeCookie?.value) {
    return localeCookie.value
  }

  const headersList = await headers()
  const acceptLanguage = headersList.get('accept-language')
  if (acceptLanguage) {
    const preferredLocale = acceptLanguage.split(',')[0]?.split('-')[0]
    if (preferredLocale) {
      return preferredLocale
    }
  }

  return DEFAULT_LOCALE
}

export default async function LocaleNotFound(): Promise<JSX.Element> {
  const locale = await getLocaleFromRequest()
  const { isEnabled: draftModeEnabled } = await draftMode()

  // not-found.tsx does not receive searchParams props — read the live_preview hash
  // that middleware extracted from the URL and injected as a custom request header.
  const allHeadersStore = await headers()
  const previewHash = allHeadersStore.get('x-live-preview-hash') ?? undefined
  const isPreview = draftModeEnabled || !!previewHash

  const props = await contentAdapter.getNotFound(locale, isPreview, previewHash)
  const notFoundProps = stripUndefined(props)

  return <NotFound {...notFoundProps} />
}
