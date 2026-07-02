'use client'

import { LocalizedHeaderData } from '@repo/core/types/navigation'

import { LanguageOption } from '@repo/ui/components/molecules/language-selector/LanguageSelector'
import HeaderController from '@repo/ui/components/organisms/header/HeaderController'

import { useOnLocaleChange } from '@app/lib/i18n/use-on-locale-change'

interface AppHeaderControllerProps {
  data: LocalizedHeaderData
  languageOptions: LanguageOption[]
}

export default function AppHeaderController({ data, languageOptions }: AppHeaderControllerProps): JSX.Element {
  const onLocaleChange = useOnLocaleChange()

  return <HeaderController data={data} languageOptions={languageOptions} onLocaleChange={onLocaleChange} />
}
