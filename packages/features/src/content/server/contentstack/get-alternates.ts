import { PageUrlData } from '@repo/core/types'
import camelize from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { getEntry } from './sdk'
import { UrlFields } from './types/built-in'

async function getAlternates(
  contentType: string,
  uid: string,
  currentLocale: string,
  locales: readonly string[],
): Promise<PageUrlData[]> {
  const alternates = await Promise.all(
    locales
      .filter((locale) => locale !== currentLocale)
      .map(async (locale) => {
        const entry = camelize(
          await getEntry<UrlFields>(contentType, (query) => query.language(locale).where('uid', uid).only('url')),
        )
        if (!entry) {
          console.warn(`No entry found for ${contentType} ${uid} in ${locale}`)
          return undefined
        }
        return { locale, slug: entry.url }
      }),
  )
  return alternates.filter(isDefined)
}

export default getAlternates
