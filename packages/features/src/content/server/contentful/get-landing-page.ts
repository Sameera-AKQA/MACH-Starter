import { GetLandingPage, GetPagesForIndexing, LandingPageData } from '@repo/core/types'

import { getIndexingBasicFields } from '../common/utils'
import getAlternates from './get-alternates'
import { mapComponents } from './mappings/components'
import { mapSeo } from './mappings/general'
import { getAll } from './sdk'
import { NormalizedEntry, SearchQueryParams } from './types/built-in'
import { ComponentItem, Reference, SeoFields } from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { forLocales, getIndexingParams, normalizeEntry } from './utils'

type LandingPageFields = {
  title: string
  url: string
  seo: Reference<SeoFields>
  components: ComponentItem[]
}

const getLandingPages = async (
  queryParams: SearchQueryParams,
  locale: string,
  locales?: readonly string[],
  draftMode?: boolean,
): Promise<LandingPageData[]> => {
  const entries: NormalizedEntry<LandingPageFields>[] = await getAll<LandingPageFields>(
    PageContentType.landingPage,
    {
      locale,
      ...queryParams,
    },
    draftMode,
  )

  return Promise.all(
    entries.map(async (entry) => {
      const {
        sys: { id },
        title,
        url,
        seo,
        components: rawComponents,
      } = entry

      const alternates = locales?.length ? await getAlternates(PageContentType.landingPage, id, locale, locales) : []
      const components = await mapComponents(rawComponents, locale)
      return {
        id,
        title,
        locale,
        slug: url,
        alternates,
        seo: mapSeo(normalizeEntry(seo)),
        components,
      }
    }),
  )
}

export const getLandingPage: GetLandingPage = async (slug, locale, locales, draftMode?: boolean) => {
  const landingPage = (await getLandingPages({ 'fields.url': slug }, locale, locales, draftMode))[0]

  return landingPage
}

export const getLandingPagesForIndexing: GetPagesForIndexing = async (locales, { publishedSince } = {}) => {
  return forLocales(locales, async (locale) => {
    const landingPages = await getLandingPages(getIndexingParams(publishedSince), locale)
    return landingPages.map(getIndexingBasicFields)
  })
}
