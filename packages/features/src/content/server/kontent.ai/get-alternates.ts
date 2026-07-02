import { PageUrlData } from '@repo/core/types'
import camelize from '@repo/core/utils/camelize'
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
        const entry = camelize(
          await getEntry<UrlFields>(contentType, (query) =>
            query.languageParameter(locale).equalsFilter('id', id).elementsParameter(['slug']),
          ),
        )
        if (!entry) {
          console.warn(`No entry found for ${contentType} ${id} in ${locale}`)
          return undefined
        }
        return { locale, slug: entry.slug.value }
      }),
  )
  return alternates.filter(isDefined)
}

export default getAlternates
