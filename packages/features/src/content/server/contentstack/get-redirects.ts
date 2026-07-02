import { GetRedirectRules, GetRedirects, RedirectRule } from '@repo/core/types'
import camelize, { Camelize } from '@repo/core/utils/camelize'

import { mapInternalLinkReferenceFields } from './mappings/general'
import { getAll } from './sdk'
import { ContentType } from './types/content-types'
import { InternalLinkReferenceFields } from './types/global-fields'
import { forLocales, urlReference } from './utils'

interface RedirectEntryFields {
  source: string
  destination: Camelize<InternalLinkReferenceFields>[] | undefined
  is_permanent_redirect: boolean
}

interface RedirectsConfigFields {
  configs?: {
    item: RedirectEntryFields
  }[]
  is_enabled: boolean
}

export const getRedirectRules: GetRedirectRules = async (locales: readonly string[]) => {
  console.log('Getting redirects by locale')
  // Getting redirects by local,
  // though it should be only one 'Redirect Config' item in the CMS
  const redirectsByLocale = await getRedirects(locales).catch((err) => {
    console.log(err)
  })

  if (redirectsByLocale) {
    let reds: RedirectRule[] = []

    for (const locale of locales) {
      if (redirectsByLocale[locale] && redirectsByLocale[locale].length > 0) {
        console.log(`Redirects for locale ${locale} were found`)
        reds = reds.concat(redirectsByLocale[locale])
      }
    }

    // Keeps only the unique entries based on the 'source' field of the rules
    return reds.filter((value, _index, array) => {
      return array.find((r) => r.source == value.source)
    })
  }

  // No redirection rules are returned otherwise
  return []
}

export const getRedirects: GetRedirects = (locales) => {
  return forLocales(locales, async (locale) => {
    const entry = (
      await getAll<RedirectsConfigFields>(ContentType.redirectsConfig, (query) =>
        query
          .language(locale)
          .where('is_enabled', true)
          .includeReference(['configs.item.destination'])
          .only(...urlReference('configs.item.destination')),
      )
    )[0]

    if (!entry) return []

    const { configs = [] } = camelize(entry)

    return configs.map(({ item: { source, destination, isPermanentRedirect } }) => {
      return {
        source,
        destination: mapInternalLinkReferenceFields(destination[0]),
        permanent: isPermanentRedirect,
      }
    })
  })
}
