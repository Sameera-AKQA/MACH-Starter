import { toSnakeCase } from '@repo/core/utils/camelize'

export function kontentaiTags(itemId: string, elementCodename: string): Record<string, string> {
  if (!itemId || !elementCodename) return {}

  return {
    'data-kontent-item-id': itemId,
    'data-kontent-element-codename': toSnakeCase(elementCodename),
  }
}
