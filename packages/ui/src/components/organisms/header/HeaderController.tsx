'use client'

import { LOCALES } from '@repo/core/config/locales'
import { LocalizedHeaderData } from '@repo/core/types/navigation'

import { LanguageOption, LocaleChangeHandler } from '@repo/ui/components/molecules/language-selector/LanguageSelector'
import Header from '@repo/ui/components/organisms/header/Header'
import { useLocale } from '@repo/ui/hooks/locales'

interface HeaderControllerProps {
  data: LocalizedHeaderData
  languageOptions: LanguageOption[]
  onLocaleChange?: LocaleChangeHandler
}

export default function HeaderController({
  data,
  languageOptions,
  onLocaleChange,
}: HeaderControllerProps): JSX.Element {
  const locale = useLocale()
  const showLocaleSelector = LOCALES.length > 1

  const headerProps = data[locale]

  return (
    <Header
      {...headerProps}
      languageOptions={languageOptions}
      showLocaleSelector={showLocaleSelector}
      onLocaleChange={onLocaleChange}
    />
  )
}
