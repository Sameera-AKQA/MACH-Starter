import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { ArticleListing } from '@repo/core/types'

import { mapCategory } from './mappings/general'
import { getEntry, getPage } from './sdk'
import { NormalizedEntry } from './types/built-in'
import { CategoryFields, CustomLinkedItem } from './types/component-content-type'
import { ContentType, PageContentType } from './types/content-types'

export interface ArticleListingFields extends IContentItemElements {
  title: Elements.TextElement
  slug: Elements.UrlSlugElement
  publishedDate: Elements.DateTimeElement
  author: Elements.TextElement
  intro: Elements.TextElement
  category: CustomLinkedItem<CategoryFields>
}

interface CategoryEntryFields extends IContentItemElements, Pick<CategoryFields, 'title' | 'key'> {}

/**
 * @param locale - The locale to get the article listing for
 * @param pageSize - The number of articles to return per page
 * @param pageNumber - The page number to return
 * @param categoryKey - The codename of the category to filter the articles by
 * @param draftMode - When true, uses Kontent Delivery Preview API (requires Draft Mode + ENABLE_PREVIEW)
 * @returns The article listing
 */
export async function getArticleListing(
  locale: string,
  pageSize = 10,
  pageNumber?: number,
  categoryKey?: string | undefined,
  draftMode: boolean = false,
): Promise<ArticleListing[]> {
  let categoryCodename: string | undefined = undefined
  // kontent.ai does not support filtering by nested linked items elements value, so we need to
  // 1. get the category entry by key
  // 2. use the category entry codename to filter the articles
  if (categoryKey) {
    const category = await getEntry<CategoryEntryFields>(ContentType.category, (query) =>
      query.languageParameter(locale).elementsParameter(['title', 'key']).equalsFilter('elements.key', categoryKey),
    )

    if (category) {
      categoryCodename = category.system.codename
    }
  }

  const entries: NormalizedEntry<ArticleListingFields>[] | undefined =
    (await getPage<ArticleListingFields>(
      PageContentType.article,
      (query) => {
        if (categoryCodename) {
          query = query.containsFilter('elements.category', [categoryCodename])
        }

        return query.languageParameter(locale).orderByDescending('elements.published_date')
      },
      { pageSize, pageNumber },
      draftMode,
    )) ?? []

  return entries.map((entry) => {
    const {
      system: { id },
      category,
      title: { value: title },
      slug: { value: url },
      publishedDate: { value: publishedDate },
      author: { value: author },
      intro: { value: intro },
    } = entry

    return {
      id,
      title,
      url,
      publishedDate: publishedDate as string,
      author,
      intro,
      previewDetails: { entryId: id },
      category: mapCategory(category?.value?.[0]),
    }
  })
}
