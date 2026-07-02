/**
 * Resolve CMS slug env vars from the web app (`NEXT_PUBLIC_*`) so Playwright targets match deployments.
 */

export function normalizeSlug(slug: string): string {
  const trimmed = slug.trim()

  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

export function searchPagePath(): string {
  return normalizeSlug(process.env.NEXT_PUBLIC_SEARCH_PAGE_SLUG ?? '/search')
}

export function newsPagePath(): string {
  return normalizeSlug(process.env.NEXT_PUBLIC_NEWS_PAGE_SLUG ?? '/news')
}

export function contactPagePath(): string {
  return normalizeSlug(process.env.NEXT_PUBLIC_CONTACT_US_PAGE_SLUG ?? '/contact-us')
}
