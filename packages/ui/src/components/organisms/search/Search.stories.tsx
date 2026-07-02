import type { Meta, StoryObj } from '@storybook/react'
import { algoliasearch } from 'algoliasearch'
import { HttpResponse, http } from 'msw'
import { Configure, Hits, InfiniteHits, InstantSearch } from 'react-instantsearch'

import {
  SearchResults,
  FiltersMenu,
  LoadMoreButton,
  Pagination,
  ResultStats,
  SearchBox,
  SearchLoader,
  NoResultFound,
} from './Search'
import { mockAlgoliaResponseFew, mockAlgoliaResponseMany, mockAlgoliaResponseNoResults } from './Search.example'

const ALGOLIA_ENDPOINT = 'https://*-dsn.algolia.net/1/indexes/*/queries'

const searchClient = algoliasearch('storybook', 'storybook')

const SearchPageLayout = (): JSX.Element => <div />

const meta: Meta<typeof SearchPageLayout> = {
  title: 'organisms/SearchComponents',
  component: SearchPageLayout,
  decorators: [
    (Story) => (
      <InstantSearch searchClient={searchClient} indexName="website_en">
        <Configure query="technology" hitsPerPage={10} />
        <Story />
      </InstantSearch>
    ),
  ],
  parameters: {
    msw: {
      handlers: [http.post(ALGOLIA_ENDPOINT, () => HttpResponse.json(mockAlgoliaResponseMany))],
    },
  },
}

export default meta

type Story = StoryObj<typeof SearchPageLayout>

const resultStyles = {
  item: 'border-b border-grey-200 py-6 last:border-b-0',
}

export const WithResults: Story = {
  name: 'With Results',
  render: () => (
    <>
      <SearchBox />
      <ResultStats />
      <FiltersMenu attribute="categoryName" title="Category" />
      <Hits hitComponent={SearchResults} classNames={resultStyles} />
      <Pagination numberOfPages={2} pageNumber={0} />
    </>
  ),
}

export const FewResults: Story = {
  name: 'Few Results',
  render: () => (
    <>
      <SearchBox />
      <ResultStats />
      <Hits hitComponent={SearchResults} classNames={resultStyles} />
    </>
  ),
  parameters: {
    msw: {
      handlers: [http.post(ALGOLIA_ENDPOINT, () => HttpResponse.json(mockAlgoliaResponseFew))],
    },
  },
}

export const NoResults: Story = {
  name: 'No Results',
  render: () => (
    <>
      <SearchBox />
      <NoResultFound noResultFoundText="Try different keywords or browse our categories." />
    </>
  ),
  parameters: {
    msw: {
      handlers: [http.post(ALGOLIA_ENDPOINT, () => HttpResponse.json(mockAlgoliaResponseNoResults))],
    },
  },
}

export const ErrorState: Story = {
  name: 'Error State',
  render: () => (
    <>
      <SearchBox />
      <div className="rounded-md border border-red-200 bg-red-50 p-6 text-red-700">
        <p className="font-semibold">Search unavailable</p>
        <p className="mt-1 text-sm">Could not connect to the search service. Please try again later.</p>
      </div>
    </>
  ),
  parameters: {
    msw: {
      handlers: [http.post(ALGOLIA_ENDPOINT, () => new HttpResponse(null, { status: 500 }))],
    },
  },
}

export const LoadMoreResults: Story = {
  name: 'Load More Results',
  render: () => (
    <>
      <SearchBox />
      <SearchLoader isPage={true} />
      <InfiniteHits
        showPrevious={false}
        hitComponent={SearchResults}
        classNames={{
          loadMore: 'hidden',
          ...resultStyles,
        }}
      />
      <LoadMoreButton />
    </>
  ),
}
