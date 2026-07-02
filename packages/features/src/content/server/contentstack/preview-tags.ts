import { addEditableTags } from '@contentstack/utils'
import type { EntryEmbedable } from '@contentstack/utils'

import { ENABLE_PREVIEW } from '@repo/core/config/environment'
import { ContentstackEditTags, PreviewDetails } from '@repo/core/types'
import { Camelize, camelizePreservingKeys } from '@repo/core/utils/camelize'

export type PreviewTaggedEntry<T> = Camelize<T> & { $?: ContentstackEditTags['$'] }

export function camelizeWithEditTags<T>(entry: T): PreviewTaggedEntry<T> {
  return camelizePreservingKeys(entry, ['$']) as PreviewTaggedEntry<T>
}

export function applyPreviewTags<T extends object>(entry: T, contentTypeUid: string, locale: string): T {
  const isPreview = ENABLE_PREVIEW
  if (!isPreview) return entry

  addEditableTags(entry as EntryEmbedable, contentTypeUid, true, locale)

  return entry
}

export function extractEditTags(node: { $?: unknown } | undefined): PreviewDetails | undefined {
  if (!node?.$) return undefined

  return { editTags: { $: node.$ as ContentstackEditTags['$'] } }
}
