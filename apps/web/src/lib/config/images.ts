// TODO: For CLient implementation, remove the CMS_PROVIDER and use the adapter directly
// eg. export { imageAdapter } from '@repo/features/images/contentstack'
import { CMS_PROVIDER } from '@repo/core/config/environment'
import { ImageAdapter } from '@repo/core/types'

import { imageAdapter as contentfulAdapter } from '@repo/features/images/contentful'
import { imageAdapter as contentstackAdapter } from '@repo/features/images/contentstack'
import { imageAdapter as kontentAdapter } from '@repo/features/images/kontent-ai'

const adapterByProvider: Record<string, ImageAdapter> = {
  contentful: contentfulAdapter,
  contentstack: contentstackAdapter,
  'kontent.ai': kontentAdapter,
}

export const imageAdapter: ImageAdapter = adapterByProvider[CMS_PROVIDER] ?? contentstackAdapter
