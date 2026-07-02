import { Elements, IContentItemElements, MultipleItemsQuery, ClientTypes } from '@kontent-ai/delivery-sdk'

import { ArticlePageData, GetArticlePage, GetPagesForIndexing, SearchResult } from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'

import { getIndexingBasicFields } from '../common/utils'
import getAlternates from './get-alternates'
import { mapComponents, mapRelatedContent } from './mappings/components'
import { mapCategory, mapSeo } from './mappings/general'
import { getAll } from './sdk'
import { NormalizedEntry } from './types/built-in'
import {
  CategoryFields,
  ComponentItem,
  CustomLinkedItem,
  RelatedContentFields,
  SeoFields,
} from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { forLocales, getIndexingParams } from './utils'

interface ArticlePageFields extends SeoFields, IContentItemElements {
  title: Elements.TextElement
  slug: Elements.UrlSlugElement
  publishedDate: Elements.DateTimeElement
  author: Elements.TextElement
  intro: Elements.TextElement
  category: CustomLinkedItem<CategoryFields>
  components: CustomLinkedItem<ComponentItem>
  relatedContent: CustomLinkedItem<RelatedContentFields>
}

const getArticlePages = async (
  filter: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
  locale: string,
  locales?: readonly string[],
  draftMode = false,
): Promise<ArticlePageData[]> => {
  const articleFields: NormalizedEntry<ArticlePageFields>[] = await getAll<ArticlePageFields>(
    PageContentType.article,
    filter,
    draftMode,
  )

  return Promise.all(
    articleFields.map(async (entry) => {
      const {
        system: { id },
        title,
        slug,
        seoTitle,
        seoDescription,
        seoKeywords,
        seoImage,
        seoNoIndex,
        publishedDate,
        author,
        intro,
        components: rawComponents = [],
        relatedContent,
        category,
      } = entry

      const alternates = locales?.length ? await getAlternates(PageContentType.article, id, locale, locales) : []

      return {
        id,
        title: title.value,
        locale,
        slug: slug.value,
        alternates,
        seo: mapSeo({
          seoTitle,
          seoDescription,
          seoKeywords,
          seoImage,
          seoNoIndex,
        }),
        previewDetails: { entryId: id },
        category: mapCategory(category?.value?.[0]),
        publishedDate: publishedDate.value as string,
        author: author.value,
        intro: intro.value,
        relatedContent: mapRelatedContent(relatedContent?.value?.[0]?.elements),
        components: await mapComponents(rawComponents as Camelize<ComponentItem>[], locale, draftMode),
      }
    }),
  )
}

export const getArticlePage: GetArticlePage = async (slug, locale, locales, draftMode = false) => {
  const articlePage = (
    await getArticlePages((q) => q.equalsFilter('elements.slug', slug), locale, locales, draftMode)
  )[0]

  return articlePage
}

export const getArticlePagesForIndexing: GetPagesForIndexing = async (locales, { publishedSince } = {}) => {
  return forLocales(locales, async (locale) => {
    const articlePages = await getArticlePages(
      (q) => {
        return getIndexingParams(q, publishedSince)
      },
      locale,
      undefined,
    )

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
