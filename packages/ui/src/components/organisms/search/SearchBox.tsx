'use client'

import { useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { FormEventHandler } from 'react'
import { SearchBox as AlgoliaSearchBox } from 'react-instantsearch'

import { SEARCH_PAGE_SLUG } from '@repo/core/config/slugs'
import { buildSiteUrl } from '@repo/core/utils/url'

import CrossCircle from '@repo/ui/components/atoms/icons/cross-in-circle/CrossCircle'
import { useLocale } from '@repo/ui/hooks/locales'

export interface SearchBoxProps {
  placeholder?: string
  searchAsYouType?: boolean
  className?: string
  onSubmit?: FormEventHandler<HTMLFormElement>
}

const SearchBox = ({ searchAsYouType = false, placeholder, onSubmit, className }: SearchBoxProps): JSX.Element => {
  const formatMessage = useTranslations()
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()

  const isSearchPage = pathname?.includes(SEARCH_PAGE_SLUG)

  const handleSearch = () => {
    // on search, if it is not search page, navigate to search page
    // a search will be performed automatically on load search page
    // so there is no duplicate search API called
    const options = {
      addTrailingSlash: false,
    }
    const query = (document.querySelector('input[type=search]') as HTMLInputElement).value
    router.push(buildSiteUrl(`${SEARCH_PAGE_SLUG}/?query=${query}`, locale, options))
  }

  return (
    <AlgoliaSearchBox
      searchAsYouType={searchAsYouType}
      placeholder={placeholder ?? formatMessage('search')}
      classNames={{
        root: className ?? 'mb-6 md:mb-8',
        form: 'relative',
        reset: 'absolute inset-y-0 right-3.5',
        submit: 'absolute inset-y-0 left-0 flex items-center pl-3',
        submitIcon: 'w-4 h-4',
        input: 'text-grey-900 block h-11 rounded-lg border-grey-300 py-4 px-10 text-base border w-full searchbox-input',
        loadingIcon: 'absolute inset-y-0 right-12 h-full',
      }}
      onSubmit={onSubmit}
      resetIconComponent={() => <CrossCircle />}
      // pass undefined to query hook to use the default search function in algolia
      queryHook={isSearchPage ? undefined : handleSearch}
    />
  )
}

export default SearchBox
