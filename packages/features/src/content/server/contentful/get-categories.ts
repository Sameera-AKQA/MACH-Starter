import { Category } from '@repo/core/types'
import { isDefined } from '@repo/core/utils/guards'

import { mapCategory } from './mappings/general'
import { getAll } from './sdk'
import { CategoryFields } from './types/component-content-type'
import { ContentType } from './types/content-types'

export async function getAllCategories(locale: string): Promise<Category[]> {
  const categoriesFields = await getAll<CategoryFields>(ContentType.category, {
    locale,
    select: 'fields.title,fields.key',
  })
  return categoriesFields.map(mapCategory).filter(isDefined)
}
