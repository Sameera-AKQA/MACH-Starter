import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { stripUndefined } from '@repo/core/utils/general'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import Dynamic from '@repo/ui/components/utils/composites/Dynamic'

import { contentAdapter } from '@app/lib/config/content'

interface LandingPageProps {
  params: Promise<{ locale: string; slug: string[] }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

export async function generateStaticParams(): Promise<{ locale: string; slug: string[] }[]> {
  const slugs = await contentAdapter.getSlugs('landingPage', LOCALES)

  const params = Object.entries(slugs).flatMap(([locale, slugsForLocale]) =>
    slugsForLocale
      .filter((slug) => slug !== '/') // Homepage handled separately
      .map((slug) => ({
        locale,
        slug: slug.replace(/^\//, '').split('/'),
      })),
  )

  return params
}

export async function generateMetadata({ params, searchParams }: LandingPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const slugPath = `/${slug.join('/')}`
  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getLandingPage(slugPath, locale, LOCALES, isPreview, previewHash)

  if (!page) {
    return { title: 'Page Not Found' }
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

export default async function LandingPage({ params, searchParams }: LandingPageProps): Promise<JSX.Element> {
  const { locale, slug } = await params

  setRequestLocale(locale)

  const slugPath = `/${slug.join('/')}`

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getLandingPage(slugPath, locale, LOCALES, isPreview, previewHash)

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
