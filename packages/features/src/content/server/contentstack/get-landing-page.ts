import type { Query } from 'contentstack'

import { GetLandingPage, GetPagesForIndexing, LandingPageData, SearchResult } from '@repo/core/types'
import camelize from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { getIndexingBasicFields } from '../common/utils'
import getAlternates from './get-alternates'
import { mapComponents } from './mappings/components'
import { mapInternalLink, mapSeo } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { createPreviewStack, getAll } from './sdk'
import { ContentType, PageContentType } from './types/content-types'
import { CategoryFields, ComponentFields, SeoFields } from './types/global-fields'
import { forLocales, urlReference } from './utils'

type LandingPageFields = {
  title: string
  url: string
  seo: SeoFields
  components: ComponentFields[]
}

const getLandingPages = async (
  filter: (query: Query) => Query,
  locale: string,
  locales?: readonly string[],
  stack?: ReturnType<typeof createPreviewStack>,
): Promise<LandingPageData[]> => {
  const entries = await getAll<LandingPageFields>(
    PageContentType.landingPage,
    (query) =>
      filter(query.language(locale))
        .includeReference([
          'components.features.items.link.internal',
          'components.related_content.items.link.internal',
          'components.interactive_map.categories.link.reference',
          'components.news_listing.category',
          'components.team_profiles.profiles.link.internal',
        ])
        .only(...urlReference('components.features.items.link.internal'))
        .only(...urlReference('components.related_content.items.link.internal'))
        .only(...urlReference('components.interactive_map.categories.link.reference'))
        .only(...urlReference('components.team_profiles.profiles.link.internal')),
    stack,
  )

  return Promise.all(
    entries.map(async (entry) => {
      applyPreviewTags(entry, PageContentType.landingPage, locale)
      const { uid, title, url, seo, components, $ } = camelizeWithEditTags(entry)

      const alternates = locales?.length ? await getAlternates(PageContentType.landingPage, uid, locale, locales) : []

      return {
        id: uid,
        title,
        locale,
        slug: url,
        alternates,
        seo: mapSeo(seo),
        previewDetails: extractEditTags({ $ }),
        components: await mapComponents(components, locale, stack),
      }
    }),
  )
}

export const getLandingPage: GetLandingPage = async (
  slug,
  locale,
  locales,
  draftMode?: boolean,
  previewHash?: string,
) => {
  const stack = draftMode ? createPreviewStack(previewHash, PageContentType.landingPage) : undefined
  const landingPage = (await getLandingPages((q) => q.where('url', slug), locale, locales, stack))[0]

  return landingPage
}

export const getLandingPagesForIndexing: GetPagesForIndexing = async (locales, { publishedSince } = {}) => {
  return forLocales(locales, async (locale) => {
    const landingPages = await getLandingPages((q) => {
      if (publishedSince) {
        q = q.greaterThanOrEqualTo('publish_details.time', publishedSince.toISOString())
      }
      return q
    }, locale)

    if (!landingPages.length) return []

    const categorySlugs = await getCategorySlugs(locale)

    return landingPages.map((landingPage) => {
      const { slug } = landingPage
      return {
        ...getIndexingBasicFields(landingPage),
        isCategoryPage: categorySlugs.has(slug),
      } as SearchResult
    })
  })
}

async function getCategorySlugs(locale: string) {
  const entries = await getAll<Pick<CategoryFields, 'link'>>(ContentType.category, (q) =>
    q
      .language(locale)
      .includeReference('link.reference')
      .only(...urlReference('link.reference')),
  )

  const slugs = entries
    .map((x) => camelize(x.link))
    .filter(isDefined)
    .map((x) => mapInternalLink(x))
    .map((x) => x.href)

  return new Set(slugs)
}
