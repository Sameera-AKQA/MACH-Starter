'use client'

import { algoliasearch, SearchClient } from 'algoliasearch'
import { useSearchParams } from 'next/navigation'
import { ReactNode, Suspense } from 'react'
import { InstantSearchNext } from 'react-instantsearch-nextjs'

import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from '@repo/core/config/environment'
import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { getIndexName } from '@repo/core/utils/search'

import { useLocale } from '@repo/ui/hooks/locales'

export interface SearchWrapperProps {
  /** isEmptySearchDisabled prevents searching for empty string if true*/
  isEmptySearchDisabled?: boolean
  children: ReactNode
}

// Create Algolia client at module level to prevent recreation on every render
// https://support.algolia.com/hc/en-us/articles/4406451845009-React-InstantSearch-Why-isn-t-the-cache-preventing-redundant-requests-to-Algolia-
const algoliaClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_API_KEY)

function SearchWrapper({ isEmptySearchDisabled = false, children }: SearchWrapperProps): JSX.Element {
  return (
    <Suspense fallback={null}>
      <SearchWrapperInner isEmptySearchDisabled={isEmptySearchDisabled}>{children}</SearchWrapperInner>
    </Suspense>
  )
}

function SearchWrapperInner({ isEmptySearchDisabled = false, children }: SearchWrapperProps): JSX.Element {
  const searchParams = useSearchParams()
  const locale = useLocale()
  const query = searchParams?.get('query') ?? ''

  const searchClient: SearchClient = {
    ...algoliaClient,
    search(requests) {
      // if isEmptySearchDisabled is true, return an empty response instead of triggering a search
      // https://www.algolia.com/doc/guides/building-search-ui/going-further/conditional-requests/react/
      if (
        isEmptySearchDisabled &&
        Array.isArray(requests) &&
        requests.every((req) => req && req.params && !req.params.query)
      ) {
        return Promise.resolve({
          results: requests.map(() => ({
            hits: [],
            nbHits: 0,
            nbPages: 0,
            page: 0,
            processingTimeMS: 0,
            hitsPerPage: ARTICLES_PER_PAGE,
            exhaustiveNbHits: false,
            query: '',
            params: '',
          })),
        })
      }

      return algoliaClient.search(requests)
    },
  }

  const indexName = getIndexName(locale)
  const initialUiState = query
    ? {
        [indexName]: {
          query,
        },
      }
    : undefined

  return (
    /*
    algolia search routing works funny for Nextjs possibly due to the following issue:
    https://github.com/algolia/react-instantsearch/issues/3506
    and caused a broken back button, tried the alternatives in the github
    but not working. Hence using this approach at the moment
    Cons: This works only when we use the search box within the app
    refresh the search page / enter the query manually in url will not work
  */
    <InstantSearchNext indexName={indexName} searchClient={searchClient} initialUiState={initialUiState}>
      {children}
    </InstantSearchNext>
  )
}

export default SearchWrapper
