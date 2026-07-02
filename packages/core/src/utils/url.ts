import { SITE_ORIGIN } from '@repo/core/config/environment'
import { DEFAULT_LOCALE } from '@repo/core/config/locales'
import { EMAIL_PATTERN } from '@repo/core/constants/validation'
import { isLocaleUrl } from '@repo/core/utils/locales'

export function addTrailingSlash(url: string): string {
  return url.endsWith('/') ? url : `${url}/`
}

export function isRelativeUrl(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//')
}

export function isHashUrl(url: string): boolean {
  return url.startsWith('#')
}

export function isEmailAddress(url: string): boolean {
  return EMAIL_PATTERN.test(url?.replace('mailto:', '') || '')
}

export function prependMailto(url: string): string {
  return isEmailAddress(url) && !url.startsWith('mailto:') ? `mailto:${url}` : url
}

export interface BuildSiteUrlArgs {
  absolute?: boolean
  origin?: string
  addTrailingSlash?: boolean
}

export function buildSiteUrl(
  path: string,
  locale?: string,
  { absolute = false, addTrailingSlash: trailingSlashRequired = false, origin = SITE_ORIGIN }: BuildSiteUrlArgs = {},
): string {
  if (!isRelativeUrl(path)) {
    return path
  }
  let relativeUrl = !locale || isLocaleUrl(path) || locale === DEFAULT_LOCALE ? path : `/${locale}${path}`
  if (trailingSlashRequired) {
    relativeUrl = addTrailingSlash(relativeUrl)
  }
  return absolute ? `${origin ?? ''}${relativeUrl}` : relativeUrl
}

export const ABSOLUTE_WITH_TRAILING_SLASH: BuildSiteUrlArgs = {
  absolute: true,
  addTrailingSlash: false,
} as const

export const formatExternalUrl = (url: string | undefined): string => {
  return url ? (url.startsWith('//') ? `https:${url}` : url) : ''
}
