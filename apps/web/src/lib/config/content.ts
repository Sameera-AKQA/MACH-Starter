// TODO: For client implementations, remove CMS_PROVIDER and import the adapter directly
// eg. export { contentAdapter } from '@repo/features/content/server/contentstack/adapter'
import { CMS_PROVIDER } from '@repo/core/config/environment'

import { contentAdapter as contentfulAdapter } from '@repo/features/content/server/contentful/adapter'
import { contentAdapter as contentstackAdapter } from '@repo/features/content/server/contentstack/adapter'
import { contentAdapter as kontentAdapter } from '@repo/features/content/server/kontent.ai/adapter'
import type { ContentAdapter } from '@repo/features/content/types'

const contentAdapterByProvider: Record<string, ContentAdapter> = {
  contentful: contentfulAdapter,
  contentstack: contentstackAdapter,
  'kontent.ai': kontentAdapter,
}

export const contentAdapter = contentAdapterByProvider[CMS_PROVIDER] ?? contentstackAdapter
