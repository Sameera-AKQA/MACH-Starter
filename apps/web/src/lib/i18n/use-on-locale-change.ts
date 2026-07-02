'use client'

import { LocaleChangeHandler } from '@repo/ui/components/molecules/language-selector/LanguageSelector'
import { usePageContext } from '@repo/ui/contexts/PageContext'

import { usePathname, useRouter } from '@app/lib/i18n/routing'

export function useOnLocaleChange(): LocaleChangeHandler {
  const pathname = usePathname()
  const router = useRouter()
  const { alternates, slug } = usePageContext()

  return function onLocaleChange(targetLocale: string): void {
    const alternate = alternates.find((entry) => entry.locale === targetLocale)
    const path = alternate?.slug ?? (pathname || slug)
    router.replace(path, { locale: targetLocale })
  }
}
