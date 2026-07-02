import dynamic from 'next/dynamic'

export { StatsVariant } from './StatsVariant'

export const FiltersMenu = dynamic(() => import('./FiltersMenu'))
export const Pagination = dynamic(() => import('./Pagination'))
export const ResultStats = dynamic(() => import('./ResultStats'))
export const SearchBox = dynamic(() => import('./SearchBox'))
export const SearchResults = dynamic(() => import('./SearchResults'))
export const SearchWrapper = dynamic(() => import('./SearchWrapper'))
export const SelectedFilters = dynamic(() => import('./SelectedFilters'))
export const SearchClearFiltersButton = dynamic(() => import('./SearchClearFiltersButton'))
export const SearchLoader = dynamic(() => import('./SearchLoader'))
export const NoResultFound = dynamic(() => import('./SearchNoResult'))
export const LoadMoreButton = dynamic(() => import('./LoadMoreButton'))
export const FiltersMultiMenu = dynamic(() => import('./FiltersMultiMenu'))
export const FiltersAndSearchSection = dynamic(() => import('./FiltersAndSearchSection'))
