import invariant from 'tiny-invariant'

import { GetNotFound } from '@repo/core/types'

import { mapImage, mapMenu } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { createPreviewStack, getEntry } from './sdk'
import { ContentstackAsset } from './types/built-in'
import { PageContentType } from './types/content-types'
import { MenuFields } from './types/global-fields'
import { urlReference } from './utils'

interface NotFoundFields {
  uid: string
  title: string
  heading: string
  body: string
  image?: ContentstackAsset
  menu: MenuFields
}

export const getNotFound: GetNotFound = async (locale, draftMode, previewHash) => {
  const stack = draftMode ? createPreviewStack(previewHash, PageContentType.notFoundPage) : undefined

  const rawEntry = await getEntry<NotFoundFields>(
    PageContentType.notFoundPage,
    (q) =>
      q
        .language(locale)
        .includeReference(['menu.items.internal.reference'])
        .only(...urlReference('menu.items.internal.reference')),
    stack,
  )
  invariant(rawEntry, `No not found page found for locale: ${locale}`)

  applyPreviewTags(rawEntry, PageContentType.notFoundPage, locale)
  const response = camelizeWithEditTags(rawEntry)
  const { uid, title, heading, body, image, menu, $ } = response

  return {
    title,
    locale,
    previewDetails: { entryId: uid, ...extractEditTags({ $ }) },
    heading,
    body,
    image: mapImage(image),
    menu: mapMenu(menu, uid),
  }
}
