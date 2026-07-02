import { Asset } from 'contentful'
import invariant from 'tiny-invariant'

import { GetHeader } from '@repo/core/types'

import { mapImage, mapMenu } from './mappings/general'
import { getEntry } from './sdk'
import { NormalizedEntry } from './types/built-in'
import { MenuGroupFields, Reference } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { forLocales, normalizeEntry } from './utils'

interface HeaderFields {
  siteName: string
  logo: Asset
  menu: Reference<MenuGroupFields>
}

export const getHeader: GetHeader = (locales) => {
  return forLocales(locales, async (locale) => {
    const headerFields: NormalizedEntry<HeaderFields> | undefined = await getEntry<HeaderFields>(ContentType.header, {
      locale,
    })
    invariant(headerFields, `Header not found for locale: ${locale}`)

    const { siteName, logo, menu: menuFields } = headerFields
    const menu = mapMenu(normalizeEntry(menuFields))
    invariant(menu, `Menu not found for locale: ${locale}, siteName: ${siteName}`)

    return {
      siteName,
      logo: mapImage(logo),
      menu,
    }
  })
}
