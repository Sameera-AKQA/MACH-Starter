import { ArticleListing } from '@repo/core/types'
import { isDefined } from '@repo/core/utils/guards'

import { mapCategory } from './mappings/general'
import { getPage } from './sdk'
import { NormalizedEntry } from './types/built-in'
import { ArticleFields } from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { getCategoryParams, normalizeEntry } from './utils'

export async function getArticleListing(
  locale: string,
  pageSize = 10,
  pageNumber?: number,
  categoryKey?: string | undefined,
): Promise<ArticleListing[]> {
  const articles: NormalizedEntry<ArticleFields>[] | undefined =
    (await getPage<ArticleFields>(
      PageContentType.article,
      { ...getCategoryParams(categoryKey), locale, order: '-fields.publishedDate' },
      { pageSize, pageNumber },
    )) ?? []

  return articles
    .map((articleFields) => {
      const {
        sys: { id },
        category,
        title,
        url,
        publishedDate,
        author,
        intro,
      } = articleFields
      const categoryEntry = category ? normalizeEntry(category) : null
      if (!categoryEntry)
        return {
          id,
          title,
          url,
          publishedDate,
          author,
          intro,
          previewDetails: { entryId: id },
        }

      return {
        id,
        title,
        url,
        publishedDate,
        author,
        intro,
        previewDetails: { entryId: id },
        category: mapCategory(categoryEntry),
      }
    })
    .filter(isDefined)
}
