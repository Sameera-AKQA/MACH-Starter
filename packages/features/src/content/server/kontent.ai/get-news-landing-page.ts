import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { GetNewsLandingPage, GetPageForIndexing, IndexDocument, PageUrlData } from '@repo/core/types'

import { getIndexingBasicFields } from '../common/utils'
import { getArticleListing } from './get-article-listing'
import { getAllCategories } from './get-categories'
import { mapSeo } from './mappings/general'
import { getEntry, getPageCount } from './sdk'
import { SeoFields } from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { forLocales } from './utils'

interface NewsLandingPageFields extends SeoFields, IContentItemElements {
  title: Elements.TextElement
}

export const getNewsLandingPage: GetNewsLandingPage = async (
  locale: string,
  locales: readonly string[],
  pageNumber: number,
  categoryKey?: string | undefined,
  draftMode = false,
) => {
  const landingPageFields = await getEntry<NewsLandingPageFields>(
    PageContentType.newsLandingPage,
    (query) => query.languageParameter(locale),
    draftMode,
  )

  if (!landingPageFields) return

  const categories = await getAllCategories(locale, draftMode)
  const categoryCodeName = categories.find((category) => category.key === categoryKey)?.id
  const articles = await getArticleListing(locale, ARTICLES_PER_PAGE, pageNumber, categoryCodeName, draftMode)

  const { pageCount, totalCount } = await getPageCount(
    PageContentType.article,
    (query) => {
      if (categoryKey) {
        query = query.containsFilter('elements.category', [categoryKey])
      }
      return query.languageParameter(locale)
    },
    { pageSize: ARTICLES_PER_PAGE },
    draftMode,
  )

  if (!landingPageFields) return

  const {
    system: { id },
    title,
    seoTitle,
    seoDescription,
    seoKeywords,
    seoImage,
    seoNoIndex,
  } = landingPageFields
  const alternates: PageUrlData[] = locales.map((l) => ({ slug: NEWS_PAGE_SLUG, locale: l }))

  return {
    id,
    title: title.value,
    locale,
    slug: NEWS_PAGE_SLUG,
    alternates,
    seo: mapSeo({
      seoTitle,
      seoDescription,
      seoKeywords,
      seoImage,
      seoNoIndex,
    }),
    previewDetails: { entryId: id },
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
