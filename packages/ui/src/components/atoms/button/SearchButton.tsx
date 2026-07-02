'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'

export interface SearchButtonProps {
  isSearchBarOpen: boolean
  className?: string
  onClick(): void
}

const SearchButton = ({ isSearchBarOpen, className, onClick }: SearchButtonProps): JSX.Element => {
  const formatMessage = useTranslations()
  const searchLabel = formatMessage('search')

  return (
    <button
      className={clsx(
        'flex w-fit items-center',
        isSearchBarOpen && 'text-primary-600',
        !isSearchBarOpen && 'text-grey-900',
        className,
      )}
      onClick={onClick}
      aria-label={searchLabel}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <p className="hidden whitespace-nowrap pl-2.5 pr-2.5 text-sm font-medium md:block">{searchLabel}</p>
    </button>
  )
}

export default SearchButton
