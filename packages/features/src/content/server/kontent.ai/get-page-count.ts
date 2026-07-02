import { GetPageCount } from '@repo/core/types'

import { getPageCount as getPageCountSdk } from './sdk'
import { PageContentType, PageContentTypes } from './types/content-types'

export const getPageCount: GetPageCount = async (
  contentType: PageContentTypes,
  locale: string,
  pageSize: number,
  categoryKey?: string | undefined,
  draftMode = false,
) => {
  return await getPageCountSdk(
    PageContentType[contentType],
    (q) => {
      if (categoryKey) {
        q = q.containsFilter('elements.category', [categoryKey])
      }
      return q.languageParameter(locale)
    },
    { pageSize },
    draftMode,
  )
}
