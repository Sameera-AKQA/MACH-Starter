import { NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { GetNewsLandingPage, GetPageForIndexing, IndexDocument, PageUrlData } from '@repo/core/types'

import { getIndexingBasicFields } from '../common/utils'
import { getArticleListing } from './get-article-listing'
import { getAllCategories } from './get-categories'
import { mapSeo } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { createPreviewStack, getEntry, getPageCount } from './sdk'
import { PageContentType } from './types/content-types'
import { SeoFields } from './types/global-fields'
import { forLocales } from './utils'

type NewsLandingPageFields = {
  title: string
  seo: SeoFields
}

export const getNewsLandingPage: GetNewsLandingPage = async (
  locale,
  locales,
  pageNumber,
  categoryKey,
  draftMode?: boolean,
  previewHash?: string,
) => {
  const stack = draftMode ? createPreviewStack(previewHash, PageContentType.newsLandingPage) : undefined

  const rawEntry = await getEntry<NewsLandingPageFields>(
    PageContentType.newsLandingPage,
    (query) => query.language(locale),
    stack,
  )
  if (!rawEntry) return

  applyPreviewTags(rawEntry, PageContentType.newsLandingPage, locale)
  const entry = camelizeWithEditTags(rawEntry)

  const categories = await getAllCategories(locale)
  const articles = await getArticleListing(locale, ARTICLES_PER_PAGE, pageNumber, categoryKey, stack)
  const { pageCount, totalCount } = await getPageCount(
    PageContentType.article,
    (q) => {
      if (categoryKey) {
        q = q.referenceIn('category', { key: categoryKey })
      }
      return q.language(locale)
    },
    {
      pageSize: ARTICLES_PER_PAGE,
    },
    stack,
  )

  const { uid, title, seo, $ } = entry

  const alternates: PageUrlData[] = locales.map((l) => ({ slug: NEWS_PAGE_SLUG, locale: l }))

  return {
    id: uid,
    title,
    locale,
    slug: NEWS_PAGE_SLUG,
    alternates,
    seo: mapSeo(seo),
    previewDetails: extractEditTags({ $ }),
    categories,
    currentCategoryKey: categoryKey,
    articles,
    pageCount,
    totalArticleCount: totalCount,
    currentPageNumber: pageNumber,
  }
}

export const getNewsLandingPageForIndexing: GetPageForIndexing = async (locales) => {
  return forLocales(locales, async (locale) => {
    const page = await getNewsLandingPage(locale, locales, 1)
    if (!page || page.seo.noIndex) return {} as IndexDocument

    return getIndexingBasicFields({ ...page, components: [] })
  })
}
