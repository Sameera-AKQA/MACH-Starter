import { getLocale, getTranslations } from 'next-intl/server'

import SearchPageClient from './SearchPageClient'

const SearchPage = async (): Promise<JSX.Element> => {
  const formatMessage = await getTranslations()
  const locale = await getLocale()

  return (
    <SearchPageClient
      locale={locale}
      labels={{
        searchResultsFor: formatMessage('searchResultsFor'),
        filterByType: formatMessage('filterByType'),
        filterByCategory: formatMessage('filterByCategory'),
      }}
    />
  )
}

export default SearchPage
