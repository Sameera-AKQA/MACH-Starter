import { Category, MapLocation } from '@repo/core/types'
import { indexBy } from '@repo/core/utils/array'
import camelize from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { mapCoordinates } from './mappings/general'
import { getAll } from './sdk'
import { ContentType } from './types/content-types'

interface MapLocationFields {
  uid: string
  category: { uid: string }[]
  title: string
  position: string
  heading?: string
  body?: string
  link_title?: string
}

export async function getMapLocationsByCategory(categories: Category[], locale: string): Promise<MapLocation[]> {
  const categoryIndex = indexBy(categories, (c) => c.id)
  const locationFields = await getAll<MapLocationFields>(ContentType.mapLocation, (q) =>
    q
      .language(locale)
      .containedIn('category.uid', Array.from(categoryIndex.keys()))
      .only(['uid', 'title', 'heading', 'position', 'body', 'link_title', 'category.uid']),
  )

  return locationFields
    .map((field) => {
      const { uid, title, position, heading, body, linkTitle, category } = camelize(field)
      const coordinates = mapCoordinates(position)
      return coordinates
        ? {
            id: uid,
            title: heading || title,
            category: categoryIndex.get(category[0].uid) as Category,
            position: coordinates,
            body,
            linkTitle: linkTitle || undefined,
          }
        : undefined
    })
    .filter(isDefined)
}
