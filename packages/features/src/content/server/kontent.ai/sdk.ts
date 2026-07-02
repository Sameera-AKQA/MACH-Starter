import {
  createDeliveryClient,
  IContentItem,
  IContentItemElements,
  MultipleItemsQuery,
  ClientTypes,
} from '@kontent-ai/delivery-sdk'

import {
  CMS_ACCESS_TOKEN,
  CMS_ENVIRONMENT,
  CMS_PREVIEW_ACCESS_TOKEN,
  ENABLE_PREVIEW,
} from '@repo/core/config/environment'
import { PageCountResult } from '@repo/core/types'
import camelize from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { NormalizedEntry, ResolvedContentItem } from './types/built-in'
import { normalizeEntry, resolveAndMergeLinkedItems } from './utils'

const kontentAiClient = createDeliveryClient({
  defaultQueryConfig: {
    useSecuredMode: true, // Queries the Delivery API using secure access.
  },
  environmentId: CMS_ENVIRONMENT,
  secureApiKey: CMS_ACCESS_TOKEN,
  linkedItemsReferenceHandler: 'map',
})

const kontentAiPreviewClient = ENABLE_PREVIEW
  ? createDeliveryClient({
      defaultQueryConfig: {
        usePreviewMode: true,
      },
      environmentId: CMS_ENVIRONMENT,
      previewApiKey: CMS_PREVIEW_ACCESS_TOKEN,
      linkedItemsReferenceHandler: 'map',
    })
  : undefined

interface GetPageOptions {
  pageNumber?: number
  pageSize?: number
}

function getBaseQuery<T extends IContentItemElements>(contentType: string, draftMode: boolean = false) {
  const client = draftMode && kontentAiPreviewClient ? kontentAiPreviewClient : kontentAiClient
  // resolve link entries until 5 depth levels by default
  return client
    .items<IContentItem<T>>()
    .type(contentType)
    .depthParameter(5)
    .queryConfig({ waitForLoadingNewContent: true })
}

export async function getEntry<T extends IContentItemElements>(
  contentType: string,
  refineQuery: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
  draftMode: boolean = false,
): Promise<NormalizedEntry<T> | undefined> {
  try {
    const queryResult = (await refineQuery(getBaseQuery(contentType, draftMode)).toPromise()).response.data

    const { items, modularContent } = camelize(queryResult)

    // Resolve and merge linked items
    const resolvedItems = resolveAndMergeLinkedItems({ items, modularContent })
    const entry = resolvedItems[0]
    return entry ? normalizeEntry<T>(entry) : undefined
  } catch (err) {
    console.warn(err)
    return
  }
}

export async function getAll<T extends IContentItemElements>(
  contentType: string,
  refineQuery: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
  draftMode: boolean = false,
  limit: number = 500,
): Promise<NormalizedEntry<T>[]> {
  const results: ResolvedContentItem[] = []
  for (;;) {
    let query = refineQuery(getBaseQuery<T>(contentType, draftMode).includeTotalCountParameter().limitParameter(limit))

    if (results.length) {
      query = query.skipParameter(results.length)
    }

    const queryResults = (await query.toPromise()).response.data

    const { items, pagination, modularContent } = camelize(queryResults)

    // Resolve and merge linked items
    const resolvedItems = resolveAndMergeLinkedItems({ items, modularContent })
    results.push(...resolvedItems)

    // total_count will always be included in response if includeTotalCountParameter() is included
    const count = pagination.totalCount as number
    if (results.length >= count) {
      break
    }
  }

  return results.map(normalizeEntry<T>).filter(isDefined)
}

export async function getPageCount(
  contentType: string,
  refineQuery: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
  { pageSize = 10 }: GetPageOptions = {},
  draftMode: boolean = false,
): Promise<PageCountResult> {
  const query = refineQuery(getBaseQuery(contentType, draftMode).includeTotalCountParameter())
  const queryResults = (await query.toPromise()).response.data
  const totalCount = queryResults.pagination.total_count as number

  return { pageCount: Math.ceil(totalCount / pageSize), totalCount }
}

export async function getPage<T extends IContentItemElements>(
  contentType: string,
  refineQuery: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
  { pageNumber = 1, pageSize = 10 }: GetPageOptions = {},
  draftMode: boolean = false,
): Promise<NormalizedEntry<T>[] | undefined> {
  try {
    let query = refineQuery(getBaseQuery<T>(contentType, draftMode))
    query = query.skipParameter((pageNumber - 1) * pageSize).limitParameter(pageSize)

    const queryResults = (await query.toPromise()).response.data
    const { items, modularContent } = camelize(queryResults)

    // Resolve and merge linked items
    const resolvedItems = resolveAndMergeLinkedItems({ items, modularContent })

    return resolvedItems.map(normalizeEntry<T>).filter(isDefined)
  } catch (err) {
    console.error(err)
    return
  }
}

export async function getPreviewItems<T extends IContentItemElements>(
  environmentId: string,
  refineQuery: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
): Promise<NormalizedEntry<T>[]> {
  if (!ENABLE_PREVIEW || !CMS_PREVIEW_ACCESS_TOKEN) {
    return []
  }

  /**
   * Intended for the Kontent.ai plugin app only (not site draft preview, which uses {@link kontentAiPreviewClient}).
   */
  const previewClient = createDeliveryClient({
    defaultQueryConfig: {
      usePreviewMode: true,
    },
    environmentId,
    linkedItemsReferenceHandler: 'map',
    previewApiKey: CMS_PREVIEW_ACCESS_TOKEN,
  })

  const query = refineQuery(previewClient.items<IContentItem<T>>().depthParameter(5))

  const queryResults = (await query.toPromise()).response.data
  const { items, modularContent } = camelize(queryResults)
  const resolvedItems = resolveAndMergeLinkedItems({ items, modularContent })

  return resolvedItems.map(normalizeEntry<T>).filter(isDefined)
}
