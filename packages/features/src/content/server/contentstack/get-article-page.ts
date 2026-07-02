import { Query } from 'contentstack'

import { ArticlePageData, GetArticlePage, GetPagesForIndexing, SearchResult } from '@repo/core/types'

import { getIndexingBasicFields } from '../common/utils'
import getAlternates from './get-alternates'
import { mapComponents, mapRelatedContent } from './mappings/components'
import { mapCategory, mapSeo } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { createPreviewStack, getAll } from './sdk'
import { PageContentType } from './types/content-types'
import { CategoryFields, ComponentFields, RelatedContentFields, SeoFields } from './types/global-fields'
import { forLocales } from './utils'

type ArticlePageFields = {
  title: string
  url: string
  seo: SeoFields
  publishedDate: string
  author: string
  intro: string
  components: ComponentFields[]
  related_content: RelatedContentFields
  category?: CategoryFields[]
}

const getArticlePages = async (
  filter: (query: Query) => Query,
  locale: string,
  locales?: readonly string[],
  stack?: ReturnType<typeof createPreviewStack>,
): Promise<ArticlePageData[]> => {
  const entries = await getAll<ArticlePageFields>(
    PageContentType.article,
    (query) =>
      filter(query.language(locale))
        .includeReference(['related_content.items.link.internal', 'category'])
        .only('related_content.items.link.internal', 'url')
        .only('category', ['title', 'key']),
    stack,
  )

  return Promise.all(
    entries.map(async (entry) => {
      applyPreviewTags(entry, PageContentType.article, locale)
      const { uid, title, url, seo, publishedDate, author, intro, components, relatedContent, category, $ } =
        camelizeWithEditTags(entry)

      const alternates = locales?.length ? await getAlternates(PageContentType.article, uid, locale, locales) : []

      return {
        id: uid,
        title,
        locale,
        slug: url,
        alternates,
        seo: mapSeo(seo),
        previewDetails: extractEditTags({ $ }),
        category: category && mapCategory(category[0]),
        publishedDate,
        author,
        intro,
        relatedContent: mapRelatedContent(relatedContent),
        components: await mapComponents(components, locale, stack),
      }
    }),
  )
}

export const getArticlePage: GetArticlePage = async (
  slug,
  locale,
  locales,
  draftMode?: boolean,
  previewHash?: string,
) => {
  const stack = draftMode ? createPreviewStack(previewHash, PageContentType.article) : undefined
  const articlePage = (await getArticlePages((q) => q.where('url', slug), locale, locales, stack))[0]

  return articlePage
}

export const getArticlePagesForIndexing: GetPagesForIndexing = async (locales, { publishedSince } = {}) => {
  return forLocales(locales, async (locale) => {
    const articlePages = await getArticlePages((q) => {
      if (publishedSince) {
        q = q.greaterThanOrEqualTo('publish_details.time', publishedSince.toISOString())
      }
      return q
    }, locale)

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
