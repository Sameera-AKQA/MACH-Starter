import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { stripUndefined } from '@repo/core/utils/general'

import NewsLandingPage from '@repo/ui/components/templates/news/NewsLandingPage'

import { contentAdapter } from '@app/lib/config/content'
import { locales } from '@app/lib/i18n/routing'

interface NewsPageProps {
  params: Promise<{ locale: string }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

export function generateStaticParams(): { locale: string }[] {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params, searchParams }: NewsPageProps): Promise<Metadata> {
  const { locale } = await params
  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash
  const page = await contentAdapter.getNewsLandingPage(locale, LOCALES, 1, undefined, isPreview, previewHash)

  if (!page) {
    return { title: 'News' }
  }

  return {
    title: page.seo.title || page.title,
    description: page.seo.description,
    keywords: page.seo.keywords,
    openGraph: {
      title: page.seo.title || page.title,
      description: page.seo.description,
      type: 'website',
    },
  }
}

export default async function NewsPage({ params, searchParams }: NewsPageProps): Promise<JSX.Element> {
  const { locale } = await params

  setRequestLocale(locale)

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getNewsLandingPage(locale, LOCALES, 1, undefined, isPreview, previewHash)

  if (!page) {
    notFound()
  }

  const pageData = stripUndefined(page)

  return <NewsLandingPage {...pageData} />
}
