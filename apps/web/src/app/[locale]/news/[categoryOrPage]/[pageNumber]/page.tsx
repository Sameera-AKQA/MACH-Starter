import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { stripUndefined } from '@repo/core/utils/general'

import NewsLandingPage from '@repo/ui/components/templates/news/NewsLandingPage'

import { contentAdapter } from '@app/lib/config/content'

interface NewsCategoryPaginatedPageProps {
  params: Promise<{ locale: string; categoryOrPage: string; pageNumber: string }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

export async function generateStaticParams(): Promise<
  { locale: string; categoryOrPage: string; pageNumber: string }[]
> {
  const params: { locale: string; categoryOrPage: string; pageNumber: string }[] = []

  for (const locale of LOCALES) {
    const categories = await contentAdapter.getAllCategories(locale)

    for (const category of categories) {
      const { pageCount } = await contentAdapter.getPageCount('article', locale, ARTICLES_PER_PAGE, category.key)

      // Generate paths for page 2 and beyond
      for (let i = 2; i <= pageCount; i++) {
        params.push({
          locale,
          categoryOrPage: category.key,
          pageNumber: i.toString(),
        })
      }
    }
  }

  return params
}

export async function generateMetadata({ params, searchParams }: NewsCategoryPaginatedPageProps): Promise<Metadata> {
  const { locale, categoryOrPage, pageNumber } = await params
  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getNewsLandingPage(
    locale,
    LOCALES,
    Number(pageNumber) || 2,
    categoryOrPage,
    isPreview,
    previewHash,
  )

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

export default async function NewsCategoryPaginatedPage({
  params,
  searchParams,
}: NewsCategoryPaginatedPageProps): Promise<JSX.Element> {
  const { locale, categoryOrPage, pageNumber } = await params

  setRequestLocale(locale)

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getNewsLandingPage(
    locale,
    LOCALES,
    Number(pageNumber) || 2,
    categoryOrPage,
    isPreview,
    previewHash,
  )

  if (!page) {
    notFound()
  }

  const pageData = stripUndefined(page)

  return <NewsLandingPage {...pageData} />
}
