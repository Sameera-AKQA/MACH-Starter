import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { stripUndefined } from '@repo/core/utils/general'

import NewsLandingPage from '@repo/ui/components/templates/news/NewsLandingPage'

import { contentAdapter } from '@app/lib/config/content'

interface NewsCategoryPageProps {
  params: Promise<{ locale: string; categoryOrPage: string }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

export async function generateStaticParams(): Promise<{ locale: string; categoryOrPage: string }[]> {
  const params: { locale: string; categoryOrPage: string }[] = []

  for (const locale of LOCALES) {
    // Add category paths
    const categories = await contentAdapter.getAllCategories(locale)
    for (const category of categories) {
      params.push({ locale, categoryOrPage: category.key })
    }

    // Add page number paths (starting from page 2)
    const { pageCount } = await contentAdapter.getPageCount('article', locale, ARTICLES_PER_PAGE)
    for (let i = 2; i <= pageCount; i++) {
      params.push({ locale, categoryOrPage: i.toString() })
    }
  }

  return params
}

export async function generateMetadata({ params, searchParams }: NewsCategoryPageProps): Promise<Metadata> {
  const { locale, categoryOrPage } = await params
  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const isPageNumber = /^\d+$/.test(categoryOrPage)
  const page = isPageNumber
    ? await contentAdapter.getNewsLandingPage(
        locale,
        LOCALES,
        Number(categoryOrPage),
        undefined,
        isPreview,
        previewHash,
      )
    : await contentAdapter.getNewsLandingPage(locale, LOCALES, 1, categoryOrPage, isPreview, previewHash)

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

export default async function NewsCategoryPage({ params, searchParams }: NewsCategoryPageProps): Promise<JSX.Element> {
  const { locale, categoryOrPage } = await params

  setRequestLocale(locale)

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash
  // Determine if this is a page number or category key
  const isPageNumber = /^\d+$/.test(categoryOrPage)
  const page = isPageNumber
    ? await contentAdapter.getNewsLandingPage(
        locale,
        LOCALES,
        Number(categoryOrPage),
        undefined,
        isPreview,
        previewHash,
      )
    : await contentAdapter.getNewsLandingPage(locale, LOCALES, 1, categoryOrPage, isPreview, previewHash)

  if (!page) {
    notFound()
  }

  const pageData = stripUndefined(page)

  return <NewsLandingPage {...pageData} />
}
