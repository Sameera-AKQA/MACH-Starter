import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Suspense } from 'react'

import LoadingIndicator from '@repo/ui/components/atoms/loading-indicator/LoadingIndicator'
import SearchPageTemplate from '@repo/ui/components/templates/search/SearchPage'

import { locales } from '@app/lib/i18n/routing'

interface SearchPageProps {
  params: Promise<{ locale: string }>
}

export function generateStaticParams(): { locale: string }[] {
  return locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search the site',
  robots: { index: false, follow: false },
}

export default async function SearchPage({ params }: SearchPageProps): Promise<JSX.Element> {
  const { locale } = await params

  setRequestLocale(locale)

  return (
    <Suspense fallback={<LoadingIndicator size={50} />}>
      <SearchPageTemplate />
    </Suspense>
  )
}
