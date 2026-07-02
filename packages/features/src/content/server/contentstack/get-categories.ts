import { Category } from '@repo/core/types'
import camelize from '@repo/core/utils/camelize'

import { mapCategory } from './mappings/general'
import { getAll } from './sdk'
import { ContentType } from './types/content-types'
import { CategoryFields } from './types/global-fields'

export async function getAllCategories(locale: string): Promise<Category[]> {
  const entries = await getAll<CategoryFields>(ContentType.category, (query) => {
    return query.language(locale).only(['title', 'type', 'key'])
  })

  return entries.map((entry) => mapCategory(camelize(entry)))
}
