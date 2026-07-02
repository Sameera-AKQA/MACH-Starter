import { CONTACT_US_PAGE_SLUG, NEWS_PAGE_SLUG, SEARCH_PAGE_SLUG } from '@repo/core/config/slugs'
import { GetSitemap, PageContentType, PageUrlData, SitemapPageData } from '@repo/core/types'

import { getAll } from './sdk'
import { Entry, UrlFields } from './types/built-in'
import { PageContentType as ContentstackPageContentType } from './types/content-types'

async function* getSitemapImplementation(
  contentTypes: PageContentType[],
  locales: readonly string[],
): AsyncGenerator<SitemapPageData> {
  for (const contentType of contentTypes) {
    const results = await Promise.all(
      locales.map(async (locale) => {
        const entries = await getAll<Entry<UrlFields>>(ContentstackPageContentType[contentType], (query) =>
          query.language(locale).only('url'),
        )
        return entries.map((entry) => [entry.uid, locale, entry.url] as const)
      }),
    )

    const pages: Record<string, PageUrlData[]> = {}
    for (const group of results) {
      for (const [id, locale, slug] of group) {
        if (!pages[id]) {
          pages[id] = []
        }
        pages[id].push({ locale, slug })
      }
    }

    for (const [id, alternates] of Object.entries(pages)) {
      yield { id, alternates }
    }
  }

  yield { id: '_news', alternates: locales.map((locale) => ({ locale, slug: NEWS_PAGE_SLUG })) }
  yield { id: '_contact', alternates: locales.map((locale) => ({ locale, slug: CONTACT_US_PAGE_SLUG })) }
  yield { id: '_search', alternates: locales.map((locale) => ({ locale, slug: SEARCH_PAGE_SLUG })) }
}

export const getSitemap: GetSitemap = getSitemapImplementation
