import { ArticlePageData, GetArticlePage, GetPagesForIndexing, SearchResult } from '@repo/core/types'

import { getIndexingBasicFields } from '../common/utils'
import getAlternates from './get-alternates'
import { mapComponents } from './mappings/components'
import { mapCategory, mapRelatedContent, mapSeo } from './mappings/general'
import { getAll } from './sdk'
import { SearchQueryParams } from './types/built-in'
import {
  ArticleFields,
  ComponentItem,
  Reference,
  RelatedContentFields,
  SeoFields,
} from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { forLocales, getIndexingParams, normalizeEntry } from './utils'

interface ArticlePageFields extends ArticleFields {
  seo: Reference<SeoFields>
  components: ComponentItem[]
  relatedContent: Reference<RelatedContentFields>
}

const getArticlePages = async (
  queryParams: SearchQueryParams,
  locale: string,
  locales?: readonly string[],
  draftMode = false,
): Promise<ArticlePageData[]> => {
  const articleFields = await getAll<ArticlePageFields>(PageContentType.article, queryParams, draftMode)

  return Promise.all(
    articleFields.map(async (entry) => {
      const {
        sys: { id },
        title,
        url,
        seo,
        publishedDate,
        author,
        intro,
        components,
        relatedContent,
        category,
      } = entry

      const alternates = locales?.length ? await getAlternates(PageContentType.article, id, locale, locales) : []

      return {
        id,
        title,
        locale,
        slug: url,
        alternates,
        seo: mapSeo(normalizeEntry(seo)),
        previewDetails: { entryId: id },
        category: mapCategory(category && normalizeEntry(category)),
        publishedDate,
        author,
        intro,
        relatedContent: mapRelatedContent(relatedContent && normalizeEntry(relatedContent)),
        components: await mapComponents(components, locale),
      }
    }),
  )
}

export const getArticlePage: GetArticlePage = async (slug, locale, locales, draftMode = false) => {
  const articlePage = (await getArticlePages({ 'fields.url': slug }, locale, locales, draftMode))[0]

  return articlePage
}

export const getArticlePagesForIndexing: GetPagesForIndexing = async (locales, { publishedSince } = {}) => {
  return forLocales(locales, async (locale) => {
    const articlePages = await getArticlePages(getIndexingParams(publishedSince), locale)

    return articlePages.map((articlePage) => {
      const { intro, category, publishedDate, author } = articlePage
      return {
        ...getIndexingBasicFields(articlePage),
        type: 'article',
        categoryName: category?.title,
        publishedDate,
        author,
        intro,
      } as SearchResult
    })
  })
}
