'use client'

import { algoliasearch } from 'algoliasearch'
import { Configure, InfiniteHits } from 'react-instantsearch'
import { InstantSearchNext } from 'react-instantsearch-nextjs'

import { ALGOLIA_API_KEY, ALGOLIA_APP_ID } from '@repo/core/config/environment'
import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { Category } from '@repo/core/types'
import { getIndexName } from '@repo/core/utils/search'

import {
  FiltersAndSearchSection,
  LoadMoreButton,
  NoResultFound,
  SearchLoader,
  SearchResults,
} from '@repo/ui/components/organisms/search/Search'
import { useLocale } from '@repo/ui/hooks/locales'

// Create Algolia client at module level to prevent recreation on every render
const searchClient = algoliasearch(ALGOLIA_APP_ID, ALGOLIA_API_KEY)

export interface SearchNewsContentProps {
  categories: Category[]
  noResultFoundText: string
}

const SearchNewsContent = ({ categories, noResultFoundText }: SearchNewsContentProps): JSX.Element => {
  const locale = useLocale()
  const searchIndex = getIndexName(locale)

  return (
    <InstantSearchNext searchClient={searchClient} indexName={searchIndex}>
      <Configure
        facetsRefinements={{
          type: ['article'],
        }}
        hitsPerPage={ARTICLES_PER_PAGE}
      />
      <FiltersAndSearchSection searchIndex={searchIndex} categories={categories} />
      <SearchLoader isPage={true} />
      <InfiniteHits
        showPrevious={false}
        hitComponent={SearchResults}
        classNames={{
          loadMore: 'hidden',
          item: 'border-b border-grey-200 py-6 md:py-8 last:border-b-0',
        }}
      />
      <NoResultFound noResultFoundText={noResultFoundText} />
      <LoadMoreButton />
    </InstantSearchNext>
  )
}

export default SearchNewsContent
