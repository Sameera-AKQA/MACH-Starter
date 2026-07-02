import { EntryFields } from 'contentful'
import invariant from 'tiny-invariant'

import { Category, MapLocation } from '@repo/core/types'
import { indexBy } from '@repo/core/utils/array'
import { isDefined } from '@repo/core/utils/guards'

import { mapCoordinates } from './mappings/general'
import { getAll } from './sdk'
import { CategoryFields, Reference } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { normalizeEntry } from './utils'

interface MapLocationFields {
  id: string
  title: string
  category: Reference<CategoryFields>
  position: EntryFields.Location
  heading?: string
  body?: string
  linkTitle?: string
}

export async function getMapLocationsByCategory(categories: Category[], locale: string): Promise<MapLocation[]> {
  const categoryIndex = indexBy(categories, (c) => c.key)
  const locationFields = await getAll<MapLocationFields>(ContentType.mapLocation, {
    locale,
    'fields.category.sys.contentType.sys.id': ContentType.category,
    'fields.category.fields.key[in]': Array.from(categoryIndex.keys()).join(),
  })

  return locationFields
    .map((field) => {
      const { id, title, position, heading, body, linkTitle, category: cat } = field
      const coordinates = mapCoordinates(position)
      const category = normalizeEntry(cat)
      invariant(category)
      return coordinates
        ? {
            id,
            title: heading || title,
            category: categoryIndex.get(category.key) as Category,
            position: coordinates,
            body,
            linkTitle,
          }
        : undefined
    })
    .filter(isDefined)
}
