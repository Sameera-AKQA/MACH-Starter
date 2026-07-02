import { GetSlugs } from '@repo/core/types'

import { getAll } from './sdk'
import { NormalizedEntry, UrlFields } from './types/built-in'
import { PageContentType } from './types/content-types'

export const getSlugs: GetSlugs = async (pageContentType, locales) => {
  const results = await Promise.all(
    locales.map(async (locale) => {
      const entries: NormalizedEntry<UrlFields>[] = await getAll<UrlFields>(PageContentType[pageContentType], {
        locale,
      })
      return [locale, entries.map((entry) => entry.url)] as const
    }),
  )
  return Object.fromEntries(results)
}
