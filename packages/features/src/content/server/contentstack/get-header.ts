import invariant from 'tiny-invariant'

import { GetHeader } from '@repo/core/types'

import { mapImage, mapMenu } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { getEntry } from './sdk'
import { ContentstackAsset } from './types/built-in'
import { ContentType } from './types/content-types'
import { MenuFields } from './types/global-fields'
import { forLocales, urlReference } from './utils'

interface HeaderFields {
  uid: string
  site_name: string
  logo: ContentstackAsset
  menu: MenuFields
}

export const getHeader: GetHeader = (locales) => {
  return forLocales(locales, async (locale) => {
    const rawEntry = await getEntry<HeaderFields>(ContentType.header, (q) =>
      q
        .language(locale)
        .includeReference(['menu.items.internal.reference'])
        .only([
          'site_name',
          'logo',
          'menu.title',
          'menu.items.external.link',
          'menu.items.external.description',
          'menu.items.internal.title',
          'menu.items.internal.reference',
          'menu.items.internal.description',
          'menu.items.file.title',
          'menu.items.file.reference',
        ])
        .only(...urlReference('menu.items.internal.reference')),
    )
    invariant(rawEntry, `Header not found for locale: ${locale}`)

    applyPreviewTags(rawEntry, ContentType.header, locale)
    const response = camelizeWithEditTags(rawEntry)

    const { uid, siteName, logo, menu, $ } = response

    return {
      siteName,
      logo: mapImage(logo),
      menu: mapMenu(menu, uid) ?? { title: '', items: [] },
      previewDetails: { entryId: uid, ...extractEditTags({ $ }) },
    }
  })
}
