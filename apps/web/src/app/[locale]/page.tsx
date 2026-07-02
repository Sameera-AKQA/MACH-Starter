import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { stripUndefined } from '@repo/core/utils/general'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import Dynamic from '@repo/ui/components/utils/composites/Dynamic'

import { contentAdapter } from '@app/lib/config/content'
import { locales } from '@app/lib/i18n/routing'

interface HomePageProps {
  params: Promise<{ locale: string }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

export function generateStaticParams(): { locale: string }[] {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params, searchParams }: HomePageProps): Promise<Metadata> {
  const { locale } = await params

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getLandingPage('/', locale, LOCALES, isPreview, previewHash)

  if (!page) {
    return { title: 'Home' }
  }

  return {
    title: page.seo.title || page.title,
    description: page.seo.description,
    keywords: page.seo.keywords,
    openGraph: {
      title: page.seo.title || page.title,
      description: page.seo.description,
      type: 'website',
      images: page.seo.image?.url ? [{ url: page.seo.image.url }] : undefined,
    },
  }
}

export default async function HomePage({ params, searchParams }: HomePageProps): Promise<JSX.Element> {
  const { locale } = await params

  setRequestLocale(locale)

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash
  const page = await contentAdapter.getLandingPage('/', locale, LOCALES, isPreview, previewHash)

  if (!page) {
    notFound()
  }

  const { title, components } = stripUndefined(page)

  return (
    <>
      {components.length ? (
        <Dynamic components={components} />
      ) : (
        <Heading size="5xl" as="h1">
          {title}
        </Heading>
      )}
    </>
  )
}
