import { PageUrlData } from '@repo/core/types'
import { isDefined } from '@repo/core/utils/guards'

import { getEntry } from './sdk'
import { UrlFields } from './types/built-in'

async function getAlternates(
  contentType: string,
  id: string,
  currentLocale: string,
  locales: readonly string[],
): Promise<PageUrlData[]> {
  const alternates = await Promise.all(
    locales
      .filter((locale) => locale !== currentLocale)
      .map(async (locale) => {
        const entry = await getEntry<UrlFields>(contentType, { locale, 'sys.id': id, select: 'fields.url' })
        if (!entry) {
          console.warn(`No entry found for ${contentType} ${id} in ${locale}`)
          return undefined
        }
        return { locale: locale, slug: entry.url }
      }),
  )
  return alternates.filter(isDefined)
}

export default getAlternates
