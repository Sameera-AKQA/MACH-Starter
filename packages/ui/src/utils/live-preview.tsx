import { CMS_PROVIDER } from '@repo/core/config/environment'
import type { PreviewDetails } from '@repo/core/types/preview'

import { contentfulTags } from './contentful-editor'
import { contentstackTags } from './contentstack-editor'
import { kontentaiTags } from './kontentai-editor'

export function getPreviewEditTags(
  previewDetails: PreviewDetails | undefined,
  fieldId: string,
): Record<string, string> {
  const { entryId, editTags } = previewDetails ?? {}

  switch (CMS_PROVIDER) {
    case 'contentful':
      return entryId ? contentfulTags(entryId, fieldId) : {}
    case 'kontent.ai':
      return entryId ? kontentaiTags(entryId, fieldId) : {}
    case 'contentstack':
      return contentstackTags(editTags, fieldId) ?? {}
    default:
      return {}
  }
}
