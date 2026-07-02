import { useLocale as useReactAriaLocale } from '@react-aria/i18n'

import { isLocale } from '@repo/core/utils/locales'

export function useLocale(): string {
  const { locale } = useReactAriaLocale()
  return isLocale(locale) ? locale : 'en'
}
