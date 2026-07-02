import { LOCALES } from '@repo/core/config/locales'

export function isLocale(locale: string | null | undefined): locale is string {
  return !!locale && LOCALES.includes(locale)
}

export function isLocaleUrl(url: string | null | undefined): boolean {
  const localeUrlRegexes = LOCALES.map((l) => new RegExp(`^/${l}(/|$)`))
  return !!url && localeUrlRegexes.some((r) => r.test(url))
}
