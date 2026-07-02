import { GetSlugs } from '@repo/core/types'

import { getAll } from './sdk'
import { UrlFields } from './types/built-in'
import { PageContentType } from './types/content-types'

export const getSlugs: GetSlugs = async (pageContentType, locales) => {
  const results = await Promise.all(
    locales.map(async (locale) => {
      const entries = await getAll<UrlFields>(PageContentType[pageContentType], (query) =>
        query.languageParameter(locale).elementsParameter(['slug']),
      )

      return [locale, entries.map((entry) => entry.slug.value)] as const
    }),
  )
  return Object.fromEntries(results)
}
