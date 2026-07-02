import { LOCALE_REGEX } from '@repo/core/constants/general'

export const LOCALES: readonly string[] = getLocales()
export const DEFAULT_LOCALE = LOCALES[0]

function getLocales(): readonly string[] {
  const localesFromEnv = process.env.NEXT_PUBLIC_LOCALES?.split(',')
    .map((l) => l.trim())
    .filter((l) => LOCALE_REGEX.test(l))
  return localesFromEnv?.length ? localesFromEnv : ['en']
}
