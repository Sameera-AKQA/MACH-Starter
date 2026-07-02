import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'
import invariant from 'tiny-invariant'

import { GetNotFound } from '@repo/core/types'

import { mapImage, mapMenu } from './mappings/general'
import { getEntry } from './sdk'
import { CustomLinkedItem, MenuGroupFields } from './types/component-content-type'
import { PageContentType } from './types/content-types'

interface NotFoundPageFields extends IContentItemElements {
  title: Elements.TextElement
  heading: Elements.TextElement
  body: Elements.TextElement
  image: Elements.AssetsElement
  menu: CustomLinkedItem<MenuGroupFields>
}

export const getNotFound: GetNotFound = async (locale, draftMode = false) => {
  const notFoundFields = await getEntry<NotFoundPageFields>(
    PageContentType.notFoundPage,
    (query) => query.languageParameter(locale),
    draftMode,
  )

  invariant(notFoundFields, `No not found page found for locale: ${locale}`)

  const {
    system: { id: entryId },
    title: { value: title },
    heading: { value: heading },
    body: { value: body },
    image,
    menu,
  } = notFoundFields

  return {
    title,
    locale,
    previewDetails: entryId ? { entryId } : undefined,
    heading,
    body,
    image: mapImage(image.value[0]),
    menu: mapMenu(menu.value[0].elements, menu.value[0].system.id),
  }
}
