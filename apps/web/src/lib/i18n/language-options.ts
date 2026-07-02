import { LOCALES } from '@repo/core/config/locales'
import { LocalizedUIMessages } from '@repo/core/types'

import { LanguageOption } from '@repo/ui/components/molecules/language-selector/LanguageSelector'

import uiMessagesJson from '@app/lib/__generated__/ui-messages.json'

const localizedUIMessages = uiMessagesJson as LocalizedUIMessages

export function buildLanguageOptions(): LanguageOption[] {
  return LOCALES.map((locale) => ({
    key: locale,
    value: localizedUIMessages[locale].languageName,
  }))
}
