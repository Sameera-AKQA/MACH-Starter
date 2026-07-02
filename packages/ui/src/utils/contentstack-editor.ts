import type { ContentstackEditTag, ContentstackEditTags } from '@repo/core/types/preview'

function isContentstackEditTag(value: unknown): value is ContentstackEditTag {
  return typeof value === 'object' && value !== null && 'data-cslp' in value
}

export function contentstackTags(
  editTags: ContentstackEditTags | undefined,
  fieldId: string,
): ContentstackEditTag | undefined {
  if (!editTags?.$) return undefined

  const tag = editTags.$[fieldId]
  return tag && isContentstackEditTag(tag) ? tag : undefined
}
