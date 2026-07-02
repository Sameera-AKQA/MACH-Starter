import { GetPageCount } from '@repo/core/types'

import { createPreviewStack, getPageCount as getPageCountSdk } from './sdk'
import { PageContentType } from './types/content-types'

export const getPageCount: GetPageCount = async (
  contentType,
  locale,
  pageSize,
  categoryKey,
  draftMode?: boolean,
  previewHash?: string,
) => {
  const stack = draftMode ? createPreviewStack(previewHash) : undefined

  return await getPageCountSdk(
    PageContentType[contentType],
    (query) => {
      if (categoryKey) {
        query = query.referenceIn('category', { key: categoryKey })
      }

      return query.language(locale)
    },
    { pageSize },
    stack,
  )
}
