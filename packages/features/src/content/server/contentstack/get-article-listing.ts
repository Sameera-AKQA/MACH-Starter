import { ArticleListing } from '@repo/core/types'

import { mapCategory } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { createPreviewStack, getPage } from './sdk'
import { PageContentType } from './types/content-types'
import { ArticleListingFields } from './types/global-fields'

export async function getArticleListing(
  locale: string,
  pageSize = 10,
  pageNumber?: number,
  categoryKey?: string,
  stack?: ReturnType<typeof createPreviewStack>,
): Promise<ArticleListing[]> {
  const entries =
    (await getPage<ArticleListingFields>(
      PageContentType.article,
      (query) => {
        if (categoryKey) {
          query = query.referenceIn('category', { key: categoryKey })
        }

        return query
          .language(locale)
          .descending('published_date')
          .includeReference(['category'])
          .only(['title', 'url', 'published_date', 'author', 'intro', 'category'])
          .only('category', ['title', 'key'])
      },
      { pageSize, pageNumber },
      stack,
    )) ?? []

  return entries.map((entry) => {
    applyPreviewTags(entry, PageContentType.article, locale)
    const { category, uid: id, $, ...rest } = camelizeWithEditTags(entry)

    return {
      ...rest,
      id,
      previewDetails: extractEditTags({ $ }),
      category: category && mapCategory(category[0]),
    }
  })
}
