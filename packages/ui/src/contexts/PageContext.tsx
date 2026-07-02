import { I18nProvider } from '@react-aria/i18n'
import { createContext, ReactNode, useContext } from 'react'

import { DEFAULT_LOCALE } from '@repo/core/config/locales'
import { PageUrlData } from '@repo/core/types'

interface PageContextData {
  siteName: string
  alternates: PageUrlData[]
  locale: string
  slug: string
}

const pageContext = createContext<PageContextData>({ siteName: '', alternates: [], locale: DEFAULT_LOCALE, slug: '/' })

export function usePageContext(): PageContextData {
  return useContext(pageContext)
}

export type PageContextProviderProps = Partial<PageContextData> & { siteName: string; children: ReactNode }
export function PageContextProvider({
  siteName,
  alternates = [],
  locale = DEFAULT_LOCALE,
  slug = '/',
  children,
}: PageContextProviderProps): JSX.Element {
  return (
    <pageContext.Provider value={{ siteName, alternates, locale, slug }}>
      <I18nProvider locale={locale}>{children}</I18nProvider>
    </pageContext.Provider>
  )
}
