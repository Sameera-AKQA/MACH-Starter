import { Contracts, Elements, IContentItemSystemAttributes } from '@kontent-ai/delivery-sdk'

import { PageComponentTypes, PageContentType } from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'

export type NormalizedEntry<T> = Camelize<T> & {
  system: IContentItemSystemAttributes<PageComponentTypes | PageContentType>
  components?: NormalizedFields<Camelize<T>>[]
}

export type NormalizedFields<T> = T & {
  componentName?: string
  entryId?: string
}

export type UrlFields = {
  slug: Elements.UrlSlugElement
}

// Extended types for resolved items
export interface ResolvedContentItem extends Camelize<Contracts.IContentItemContract> {
  components?: Camelize<Contracts.IContentItemContract>[]
}
