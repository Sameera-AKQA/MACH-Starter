import { GetPageCount } from '@repo/core/types'

import { getPageCount as getPageCountSdk } from './sdk'
import { PageContentType, PageContentTypes } from './types/content-types'
import { getCategoryParams } from './utils'

export const getPageCount: GetPageCount = async (
  contentType: PageContentTypes,
  locale: string,
  pageSize: number,
  categoryKey?: string | undefined,
  _draftMode?: boolean,
) => {
  return await getPageCountSdk(
    PageContentType[contentType],
    { ...getCategoryParams(categoryKey), locale },
    { pageSize },
  )
}
