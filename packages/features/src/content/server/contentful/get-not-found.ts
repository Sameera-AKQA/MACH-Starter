import { Asset } from 'contentful'
import invariant from 'tiny-invariant'

import { GetNotFound } from '@repo/core/types'

import { mapImage, mapMenu } from './mappings/general'
import { getEntry } from './sdk'
import { NormalizedEntry } from './types/built-in'
import { MenuGroupFields, Reference } from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { normalizeEntry } from './utils'

interface NotFoundFields {
  title: string
  heading: string
  body: string
  menu: Reference<MenuGroupFields>
  image?: Asset
}

export const getNotFound: GetNotFound = async (locale, draftMode) => {
  const notFoundFields: NormalizedEntry<NotFoundFields> | undefined = await getEntry<NotFoundFields>(
    PageContentType.notFoundPage,
    { locale },
    draftMode,
  )

  invariant(notFoundFields, `No not found page found for locale: ${locale}`)
  const { title, heading, body, image, menu, sys } = notFoundFields
  return {
    title,
    locale,
    previewDetails: sys?.id ? { entryId: sys.id } : undefined,
    heading,
    body,
    image: mapImage(image),
    menu: mapMenu(normalizeEntry(menu)),
  }
}
