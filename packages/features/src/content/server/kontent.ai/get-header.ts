import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'
import invariant from 'tiny-invariant'

import { GetHeader } from '@repo/core/types'

import { mapImage, mapMenu } from './mappings/general'
import { getEntry } from './sdk'
import { CustomLinkedItem, MenuGroupFields } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

interface HeaderFields extends IContentItemElements {
  siteName: Elements.TextElement
  logo: Elements.AssetsElement
  menu: CustomLinkedItem<MenuGroupFields>
}

export const getHeader: GetHeader = (locales) => {
  return forLocales(locales, async (locale) => {
    const headerFields = await getEntry<HeaderFields>(ContentType.header, (query) => query.languageParameter(locale))

    invariant(headerFields, `Header not found for locale: ${locale}`)

    const {
      siteName: { value: siteName },
      logo,
      menu,
    } = headerFields

    return {
      siteName,
      logo: logo?.value?.[0]
        ? mapImage(logo.value[0])
        : {
            title: '',
            url: '',
            alt: '',
            contentType: '',
            width: 0,
            height: 0,
          },
      menu: menu?.value?.[0]
        ? mapMenu(menu.value[0].elements, menu.value[0].system.id)
        : {
            title: '',
            items: [],
          },
    }
  })
}
