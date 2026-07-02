import { ReactNode } from 'react'
import { useInstantSearch } from 'react-instantsearch'

import LoadingIndicator, { LoadingIndicatorProps } from '@repo/ui/components/atoms/loading-indicator/LoadingIndicator'

import { isSearching } from './utils'

export interface SearchProps extends LoadingIndicatorProps {
  children?: ReactNode
  isPage?: boolean
}

function SearchLoader({ children, isPage, ...props }: SearchProps): JSX.Element {
  const { status } = useInstantSearch()
  const loader = <LoadingIndicator {...props} />

  // TODO: change the approach at MB-34
  if (isSearching(status)) {
    return isPage ? <div className="flex min-h-[580px] w-full items-center justify-center">{loader}</div> : loader
  }
  return <>{children}</>
}

export default SearchLoader
