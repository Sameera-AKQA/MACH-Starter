import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { Category, MapLocation } from '@repo/core/types'
import { indexBy } from '@repo/core/utils/array'
import { isDefined } from '@repo/core/utils/guards'

import { mapCategory } from './mappings/general'
import { getAll } from './sdk'
import { CategoryFields, CustomLinkedItem } from './types/component-content-type'
import { ContentType } from './types/content-types'

interface MapLocationFields extends IContentItemElements {
  title: Elements.TextElement
  category: CustomLinkedItem<CategoryFields>
  position: Elements.TextElement
  heading: Elements.TextElement
  body: Elements.TextElement
  linkTitle: Elements.TextElement
}

export async function getMapLocationsByCategory(
  categories: Category[],
  locale: string,
  draftMode: boolean = false,
): Promise<MapLocation[]> {
  const categoryIndex = indexBy(categories, (c) => c.id)
  const locationFields = await getAll<MapLocationFields>(
    ContentType.mapLocation,
    (query) => {
      const categoryIds = Array.from(categoryIndex.keys())
      return query.languageParameter(locale).anyFilter('elements.category', categoryIds)
    },
    draftMode,
  )

  return locationFields
    .map((field) => {
      const {
        system: { id },
        title,
        position,
        heading,
        body,
        linkTitle,
        category: cat,
      } = field
      const coordinates = mapCoordinates(position.value)
      const category = cat?.value?.[0]
      if (!category) return undefined

      const mappedCategory = mapCategory(category)
      if (!mappedCategory) return undefined

      return coordinates
        ? {
            id,
            title: heading?.value || title.value,
            category: categoryIndex.get(mappedCategory.id) as Category,
            position: coordinates,
            body: body?.value,
            linkTitle: linkTitle?.value,
          }
        : undefined
    })
    .filter(isDefined)
}

function mapCoordinates(position: string): google.maps.LatLngLiteral | undefined {
  if (!position) return undefined
  const [lat, lng] = position.split(',').map(Number)
  return !isNaN(lat) && !isNaN(lng) ? { lat, lng } : undefined
}
