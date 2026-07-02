import { GetRedirectRules, GetRedirects, RedirectRule } from '@repo/core/types'

import { mapCombinedLink } from './mappings/general'
import { getEntry } from './sdk'
import { UrlFields } from './types/built-in'
import { Reference } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

export interface RedirectEntry {
  source: string
  destination: Reference<Partial<UrlFields>>
  isPermanentRedirect: boolean
}

export interface RedirectConfig {
  title: string
  items: Reference<RedirectEntry>[]
  enabled: boolean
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
    const redirectsConfig = await getEntry<RedirectConfig>(ContentType.redirectsConfig, {
      locale,
      'fields.isEnabled': true,
    })

    if (!redirectsConfig?.items?.length) return []

    return redirectsConfig.items.map((i) => {
      const { source, destination, isPermanentRedirect: permanent } = i.fields
      const href = mapCombinedLink({ title: '', referenceLink: destination }).href
      return {
        source,
        destination: href ? href : '/',
        permanent,
      } as RedirectRule
    })
  })
}
