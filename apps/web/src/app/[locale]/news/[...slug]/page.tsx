import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import { stripUndefined } from '@repo/core/utils/general'
import { ABSOLUTE_WITH_TRAILING_SLASH, buildSiteUrl } from '@repo/core/utils/url'

import ArticlePageTemplate from '@repo/ui/components/templates/news/ArticlePage'

import { contentAdapter } from '@app/lib/config/content'

interface ArticleRouteProps {
  params: Promise<{ locale: string; slug: string[] }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

const newsRegex = new RegExp(`^${NEWS_PAGE_SLUG}/`)

export async function generateStaticParams(): Promise<{ locale: string; slug: string[] }[]> {
  const slugs = await contentAdapter.getSlugs('article', LOCALES)

  return Object.entries(slugs).flatMap(([locale, slugsForLocale]) =>
    slugsForLocale.map((slug) => ({
      locale,
      slug: slug.replace(newsRegex, '').split('/'),
    })),
  )
}

export async function generateMetadata({ params, searchParams }: ArticleRouteProps): Promise<Metadata> {
  const { locale, slug } = await params
  const slugPath = `${NEWS_PAGE_SLUG}/${slug.join('/')}`

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getArticlePage(slugPath, locale, LOCALES, isPreview, previewHash)

  if (!page) {
    return { title: 'Article Not Found' }
  }

  return {
    title: page.seo.title || page.title,
    description: page.seo.description || page.intro,
    keywords: page.seo.keywords,
    authors: page.author ? [{ name: page.author }] : undefined,
    openGraph: {
      title: page.seo.title || page.title,
      description: page.seo.description || page.intro,
      type: 'article',
      publishedTime: page.publishedDate,
      authors: page.author ? [page.author] : undefined,
      images: page.seo.image?.url ? [{ url: page.seo.image.url }] : undefined,
    },
  }
}

export default async function ArticlePage({ params, searchParams }: ArticleRouteProps): Promise<JSX.Element> {
  const { locale, slug } = await params

  setRequestLocale(locale)

  const slugPath = `${NEWS_PAGE_SLUG}/${slug.join('/')}`
  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash
  const page = await contentAdapter.getArticlePage(slugPath, locale, LOCALES, isPreview, previewHash)

  if (!page) {
    notFound()
  }

  const pageData = stripUndefined(page)
  const pageUrl = buildSiteUrl(pageData.slug, locale, ABSOLUTE_WITH_TRAILING_SLASH)

  return <ArticlePageTemplate {...pageData} components={pageData.components} pageUrl={pageUrl} />
}
