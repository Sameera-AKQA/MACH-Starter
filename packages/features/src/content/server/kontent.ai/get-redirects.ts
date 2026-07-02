import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { GetRedirectRules, GetRedirects, RedirectRule } from '@repo/core/types'

import { mapInternalLinkReferenceFields } from './mappings/general'
import { getEntry } from './sdk'
import { CustomLinkedItem, ReferenceLinkFields } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

export interface RedirectEntryFields extends IContentItemElements {
  source: Elements.TextElement
  destination: CustomLinkedItem<ReferenceLinkFields>
  is_permanent_redirect: Elements.MultipleChoiceElement
}

export interface RedirectsConfigFields extends IContentItemElements {
  title: Elements.TextElement
  items: CustomLinkedItem<RedirectEntryFields>
  is_enabled: Elements.MultipleChoiceElement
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
    const redirectsConfig = await getEntry<RedirectsConfigFields>(ContentType.redirectsConfig, (query) =>
      query.languageParameter(locale).containsFilter('elements.is_enabled', ['yes']),
    )

    if (!redirectsConfig?.items?.value?.length) return []

    return redirectsConfig.items.value.map((item) => {
      const { source, destination, isPermanentRedirect } = item.elements
      const isPermanent = isPermanentRedirect.value[0]?.name.toLowerCase() === 'yes'

      return {
        source: source.value,
        destination: mapInternalLinkReferenceFields(destination),
        permanent: isPermanent,
      }
    })
  })
}
