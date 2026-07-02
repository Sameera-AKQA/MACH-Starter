'use client'

import {
  Configure,
  DynamicWidgets,
  Hits,
  useClearRefinements,
  useInstantSearch,
  useSearchBox,
} from 'react-instantsearch'

import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'
import { getIndexName } from '@repo/core/utils/search'

import LoadingIndicator from '@repo/ui/components/atoms/loading-indicator/LoadingIndicator'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import {
  FiltersMenu,
  Pagination,
  ResultStats,
  SearchBox,
  SearchResults,
  SearchWrapper,
  SelectedFilters,
  StatsVariant,
} from '@repo/ui/components/organisms/search/Search'
import ThreeColumnLayout from '@repo/ui/components/templates/layout/ThreeColumnLayout'

export interface SearchPageLabels {
  searchResultsFor: string
  filterByType: string
  filterByCategory: string
}

export interface SearchPageClientProps {
  locale: string
  labels: SearchPageLabels
}

const SearchPageClient = ({ locale, labels }: SearchPageClientProps): JSX.Element => {
  return (
    <SearchWrapper>
      <SearchPageInner locale={locale} labels={labels} />
    </SearchWrapper>
  )
}

function SearchPageInner({ locale, labels }: SearchPageClientProps): JSX.Element {
  const indexName = getIndexName(locale)
  const { query = '', refinementList } = useInstantSearch().uiState[indexName]
  const { nbPages, page } = useInstantSearch().results ?? { nbPages: 0, page: 0 }
  const { refine } = useClearRefinements()
  const { isSearchStalled } = useSearchBox()

  const title = `${labels.searchResultsFor} "${query}"`

  const filters = (
    <DynamicWidgets>
      <FiltersMenu attribute="type" sortBy={['name:asc']} title={labels.filterByType} refinementList={refinementList} />
      <FiltersMenu
        attribute="categoryName"
        sortBy={['name:asc']}
        title={labels.filterByCategory}
        refinementList={refinementList}
      />
    </DynamicWidgets>
  )

  return (
    <ThreeColumnLayout rightContent={filters}>
      <SearchBox
        onSubmit={() => {
          refine()
        }}
        className="mb-6 md:mb-8 md:w-2/3 2xl:md:w-1/2"
      />
      <Heading size="4xl" as="h1">
        {title}
      </Heading>
      <ResultStats />
      <SelectedFilters />
      <Configure hitsPerPage={ARTICLES_PER_PAGE} />
      <div className="mb-8">
        {isSearchStalled ? (
          <LoadingIndicator size={50} />
        ) : (
          <Hits
            hitComponent={SearchResults}
            classNames={{ item: 'border-b border-grey-200 py-6 md:py-8 last:border-b-0' }}
          />
        )}
      </div>
      <ResultStats variant={StatsVariant.showDetails} />
      <Pagination numberOfPages={nbPages} pageNumber={page} />
    </ThreeColumnLayout>
  )
}

export default SearchPageClient
