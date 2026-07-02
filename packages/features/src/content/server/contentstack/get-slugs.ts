import { GetSlugs } from '@repo/core/types'

import { getAll } from './sdk'
import { Entry, UrlFields } from './types/built-in'
import { PageContentType } from './types/content-types'

export const getSlugs: GetSlugs = async (pageContentType, locales) => {
  const results = await Promise.all(
    locales.map(async (locale) => {
      const entries = await getAll<Entry<UrlFields>>(PageContentType[pageContentType], (query) =>
        query.language(locale).only('url'),
      )
      return [locale, entries.map((entry) => entry.url)] as const
    }),
  )
  return Object.fromEntries(results)
}
