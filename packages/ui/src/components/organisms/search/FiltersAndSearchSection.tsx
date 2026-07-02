'use client'

import { useTranslations } from 'next-intl'
import { DynamicWidgets, useInstantSearch } from 'react-instantsearch'

import { Category } from '@repo/core/types'

import FiltersMultiMenu from './FiltersMultiMenu'
import { SearchClearFiltersButton } from './Search'
import SearchBox from './SearchBox'

export interface FiltersAndSearchSectionProps {
  searchIndex: string
  categories: Category[]
}

function FiltersAndSearchSection({ searchIndex, categories }: FiltersAndSearchSectionProps): JSX.Element {
  const formatMessage = useTranslations()
  const { refinementList } = useInstantSearch().uiState[searchIndex]

  const filter = (
    <DynamicWidgets facets={['*']}>
      <FiltersMultiMenu
        attribute="categoryName"
        sortBy={['name:asc']}
        allOptions={categories}
        title={formatMessage('filterByCategory')}
        refinementList={refinementList}
      />
    </DynamicWidgets>
  )
  return (
    <div>
      <div className="mb-1 flex justify-between">
        {filter}
        <SearchBox />
      </div>
      <SearchClearFiltersButton />
    </div>
  )
}

export default FiltersAndSearchSection
