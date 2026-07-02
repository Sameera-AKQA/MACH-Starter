import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

import { stripUndefined } from '@repo/core/utils/general'

import SearchNewsContent from '@repo/ui/components/organisms/search/SearchNewsContent'

import { contentAdapter } from '@app/lib/config/content'
import { locales } from '@app/lib/i18n/routing'

interface SearchNewsPageProps {
  params: Promise<{ locale: string }>
}

export function generateStaticParams(): { locale: string }[] {
  return locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
  title: 'Search News',
  description: 'Search news articles',
  robots: { index: false, follow: false },
}

export default async function SearchNewsPage({ params }: SearchNewsPageProps): Promise<JSX.Element> {
  const { locale } = await params

  setRequestLocale(locale)

  const categories = await contentAdapter.getAllCategories(locale)
  const noResultFoundText = 'No result found'

  return <SearchNewsContent categories={stripUndefined(categories)} noResultFoundText={noResultFoundText} />
}
