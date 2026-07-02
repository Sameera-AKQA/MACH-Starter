import { RenderOptions, render, RenderResult } from '@testing-library/react'

import { PageContextProvider, PageContextProviderProps } from '@repo/ui/contexts/PageContext'

export function renderWithPageContext(
  { siteName, locale, slug, alternates, children }: PageContextProviderProps,
  options?: RenderOptions,
): RenderResult {
  return render(
    <PageContextProvider siteName={siteName} locale={locale} slug={slug} alternates={alternates}>
      {children}
    </PageContextProvider>,
    options,
  )
}
