import { createClient, Entry } from 'contentful'

import {
  CMS_ACCESS_TOKEN,
  CMS_ENVIRONMENT,
  CMS_PREVIEW_ACCESS_TOKEN,
  CMS_SPACE_KEY,
  ENABLE_PREVIEW,
} from '@repo/core/config/environment'
import { PageCountResult } from '@repo/core/types'
import { isDefined } from '@repo/core/utils/guards'

import { EntryFields, NormalizedEntry, SearchParam, SearchQueryParams } from './types/built-in'
import { normalizeEntry } from './utils'

const contentfulClient = createClient({
  space: CMS_SPACE_KEY ?? '',
  environment: CMS_ENVIRONMENT,
  accessToken: CMS_ACCESS_TOKEN ?? '',
})

const contentfulPreviewClient = ENABLE_PREVIEW
  ? createClient({
      space: CMS_SPACE_KEY ?? '',
      environment: CMS_ENVIRONMENT,
      accessToken: CMS_PREVIEW_ACCESS_TOKEN ?? '',
      host: 'preview.contentful.com',
    })
  : undefined

interface GetPageOptions {
  pageNumber?: number
  pageSize?: number
}

export async function getAll<T>(
  contentType: string,
  queryParams: SearchQueryParams,
  draftMode?: boolean,
): Promise<NormalizedEntry<T>[]> {
  const results: Entry<EntryFields<T>>[] = []
  let modifiedQueryParams = { limit: 500, ...queryParams }
  for (;;) {
    if (results.length) {
      modifiedQueryParams = {
        ...modifiedQueryParams,
        skip: results.length,
      }
    }

    const response = await getQueryResults(contentType, modifiedQueryParams, draftMode)
    const entries: Entry<EntryFields<T>>[] = response.items as Entry<EntryFields<T>>[]
    results.push(...entries)
    if (results.length >= response.total) {
      break
    }
  }
  return results.map(normalizeEntry).filter(isDefined)
}

export async function getPageCount(
  contentType: string,
  queryParams: SearchQueryParams,
  { pageSize = 10 }: GetPageOptions = {},
): Promise<PageCountResult> {
  const totalCount = (await getQueryResults(contentType, queryParams)).total

  return { pageCount: Math.ceil(totalCount / pageSize), totalCount }
}

export async function getPage<T>(
  contentType: string,
  queryParams: SearchQueryParams,
  { pageNumber = 1, pageSize = 10 }: GetPageOptions = {},
  draftMode?: boolean,
): Promise<NormalizedEntry<T>[] | undefined> {
  try {
    const entries = (
      await getQueryResults(
        contentType,
        {
          ...queryParams,
          limit: pageSize,
          skip: (pageNumber - 1) * pageSize,
        },
        draftMode,
      )
    ).items as Entry<EntryFields<T>>[]
    return entries.map(normalizeEntry).filter(isDefined)
  } catch (err) {
    console.error(err)
    return
  }
}

export async function getEntry<T>(
  contentType: string,
  queryParams?: SearchParam,
  draftMode?: boolean,
): Promise<NormalizedEntry<T> | undefined> {
  try {
    const entry = (await getQueryResults(contentType, queryParams, draftMode)).items[0] as Entry<EntryFields<T>>
    return normalizeEntry(entry)
  } catch (err) {
    console.error(err)
    return
  }
}

function getQueryResults(contentType: string, queryParams?: SearchQueryParams, draftMode?: boolean) {
  const client = draftMode && contentfulPreviewClient ? contentfulPreviewClient : contentfulClient
  return client.getEntries({
    // eslint-disable-next-line camelcase
    content_type: contentType,
    include: 5, // resolve link entries until 5 depth levels by default
    ...queryParams,
  })
}
