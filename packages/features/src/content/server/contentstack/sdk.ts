/* eslint-disable camelcase */
import Contentstack from 'contentstack'

import { PageCountResult } from '@repo/core/types'

import { Entry, QueryResult } from './types/built-in'

const previewHostByRegion: Partial<Record<Contentstack.Region, string>> = {
  [Contentstack.Region.US]: 'rest-preview.contentstack.com',
  [Contentstack.Region.EU]: 'eu-rest-preview.contentstack.com',
  [Contentstack.Region.AZURE_NA]: 'azure-na-rest-preview.contentstack.com',
  [Contentstack.Region.AZURE_EU]: 'azure-eu-rest-preview.contentstack.com',
  [Contentstack.Region.GCP_NA]: 'gcp-na-rest-preview.contentstack.com',
}

const stackConfig = {
  api_key: process.env.CMS_SPACE_KEY ?? '',
  delivery_token: process.env.CMS_ACCESS_TOKEN ?? '',
  environment: process.env.NEXT_PUBLIC_CMS_ENVIRONMENT ?? 'production',
  region: (process.env.CMS_REGION as Contentstack.Region) ?? Contentstack.Region.US,
  branch: process.env.NEXT_PUBLIC_CMS_BRANCH ?? undefined,
}

const Stack = new Contentstack.Stack(stackConfig)

export function createPreviewStack(livePreviewHash?: string, contentTypeUid?: string): Contentstack.Stack {
  const region = stackConfig.region ?? Contentstack.Region.US
  const host = previewHostByRegion[region] ?? 'rest-preview.contentstack.com'

  const previewStack = new Contentstack.Stack({
    ...stackConfig,
    live_preview: {
      preview_token: process.env.CMS_PREVIEW_ACCESS_TOKEN ?? '',
      enable: true,
      host,
    },
  })

  if (livePreviewHash) {
    previewStack.livePreviewQuery({ live_preview: livePreviewHash, content_type_uid: contentTypeUid ?? '' })
  }

  return previewStack
}

interface GetPageOptions {
  pageNumber?: number
  pageSize?: number
}

export async function getAll<T>(
  contentType: string,
  refineQuery: (query: Contentstack.Query) => Contentstack.Query,
  stack?: Contentstack.Stack,
): Promise<Entry<T>[]> {
  const results: Entry<T>[] = []
  for (;;) {
    let query = refineQuery(getBaseQuery(contentType, stack))

    if (results.length) {
      query = query.skip(results.length)
    }

    const [entries, count] = (await query.includeCount().toJSON().find()) as QueryResult<Entry<T>>

    results.push(...entries)
    if (results.length >= count) {
      break
    }
  }
  return results
}

export async function getPage<T>(
  contentType: string,
  refineQuery: (query: Contentstack.Query) => Contentstack.Query,
  { pageNumber = 1, pageSize = 10 }: GetPageOptions = {},
  stack?: Contentstack.Stack,
): Promise<T[]> {
  let query = refineQuery(getBaseQuery(contentType, stack))

  query = query.skip((pageNumber - 1) * pageSize).limit(pageSize)
  const [entries] = (await query.includeCount().toJSON().find()) as QueryResult<T>

  return entries
}

export async function getPageCount(
  contentType: string,
  refineQuery: (query: Contentstack.Query) => Contentstack.Query,
  { pageSize = 10 }: GetPageOptions = {},
  stack?: Contentstack.Stack,
): Promise<PageCountResult> {
  const query = refineQuery(getBaseQuery(contentType, stack))
  const [count] = (await query.toJSON().count().find()) as number[]

  return { pageCount: Math.ceil(count / pageSize), totalCount: count }
}

export async function getEntry<T>(
  contentType: string,
  refineQuery: (query: Contentstack.Query) => Contentstack.Query,
  stack?: Contentstack.Stack,
): Promise<Entry<T> | undefined> {
  const query = refineQuery(getBaseQuery(contentType, stack))
  try {
    return (await query.toJSON().findOne()) as Entry<T>
  } catch (err) {
    console.warn(err)
    return
  }
}

function getBaseQuery(contentType: string, stack?: Contentstack.Stack): Contentstack.Query {
  return (stack ?? Stack).ContentType(contentType).Query().includeFallback().addParam('include_dimension', 'true')
}
