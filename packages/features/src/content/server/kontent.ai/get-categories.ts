import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { Category } from '@repo/core/types'
import { isDefined } from '@repo/core/utils/guards'

import { mapCategory } from './mappings/general'
import { getAll } from './sdk'
import { NormalizedEntry } from './types/built-in'
import { LinkedItem } from './types/component-content-type'
import { ContentType } from './types/content-types'

interface CategoryFields extends IContentItemElements {
  title: Elements.TextElement
  key: Elements.TextElement
}

export async function getAllCategories(locale: string, draftMode: boolean = false): Promise<Category[]> {
  const categoriesFields: NormalizedEntry<CategoryFields>[] = await getAll<CategoryFields>(
    ContentType.category,
    (query) => query.languageParameter(locale).elementsParameter(['title', 'key']),
    draftMode,
  )

  return categoriesFields
    .map(({ system, components, ...rest }) => {
      const category: LinkedItem<CategoryFields> = {
        system,
        elements: {
          ...rest,
        },
      }
      return mapCategory(category)
    })
    .filter(isDefined)
}
