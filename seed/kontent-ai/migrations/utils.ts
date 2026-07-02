import { ContentItemContracts } from '@kontent-ai/management-sdk'

export const createContentItem = (
  name: string,
  codename: string,
  externalId: string,
): ContentItemContracts.IAddContentItemPostContract => ({
  name,
  codename,
  type: {
    external_id: externalId,
  },
})
