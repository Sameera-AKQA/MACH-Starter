import { getIndexName } from '@repo/core/utils/search'

import { IndexRecord, SearchConfig } from './types/search'

type RemoveUnpublishedFromIndexArgs = {
  record: IndexRecord
  searchConfig: SearchConfig
}

export async function removeUnpublishedFromIndex({
  record,
  searchConfig,
}: RemoveUnpublishedFromIndexArgs): Promise<void> {
  const { locale, uid } = record
  const indexName = getIndexName(locale)
  let host: string | undefined = `${searchConfig.appId}.algolia.net`
  const fallbackHosts = [1, 2, 3]
    .map((i) => `${searchConfig.appId}-${i}.algolianet.com`)
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value)
  console.log('Removing unpublished entry', uid, 'from', indexName, 'index...')
  while (host) {
    try {
      const response = await fetch(`https://${host}/1/indexes/${indexName}/${uid}`, {
        method: 'DELETE',
        headers: {
          'X-Algolia-Application-Id': searchConfig.appId,
          'X-Algolia-API-Key': searchConfig.apiKey,
        },
      })
      if (response.ok) {
        console.log('Removed successfully from', host)
        return
      } else {
        console.warn(`Failed to remove from ${host}: ${response.status} from ${host}:\n\n${await response.text()}`)
      }
    } catch (error) {
      console.warn(`Failed to remove from ${host}:\n\n`, error)
    }
    host = fallbackHosts.pop()
    if (!host) {
      console.warn('Giving up. No more hosts to try.')
    }
  }
}
export type RemoveUnpublishedFromIndex = typeof removeUnpublishedFromIndex
