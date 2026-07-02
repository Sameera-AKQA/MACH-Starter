import { MultipleItemsQuery, type Elements, ClientTypes, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { GetLandingPage, GetPagesForIndexing, LandingPageData, SearchResult } from '@repo/core/types'
import camelize, { Camelize } from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { getIndexingBasicFields } from '../common/utils'
import getAlternates from './get-alternates'
import { mapComponents } from './mappings/components'
import { mapInternalLink, mapSeo } from './mappings/general'
import { getAll } from './sdk'
import { NormalizedEntry } from './types/built-in'
import {
  CategoryFields,
  ComponentFields,
  ComponentItem,
  CustomLinkedItem,
  SeoFields,
} from './types/component-content-type'
import { ContentType, PageContentType } from './types/content-types'
import { forLocales, getIndexingParams } from './utils'

interface LandingPageFields extends SeoFields, IContentItemElements {
  title: Elements.TextElement
  slug: Elements.UrlSlugElement
  components: CustomLinkedItem<ComponentFields>
}

const getLandingPages = async (
  filter: (query: MultipleItemsQuery<ClientTypes>) => MultipleItemsQuery<ClientTypes>,
  locale: string,
  locales?: readonly string[],
  draftMode = false,
): Promise<LandingPageData[]> => {
  const entries: NormalizedEntry<LandingPageFields>[] = await getAll<LandingPageFields>(
    PageContentType.landingPage,
    (query) => filter(query.languageParameter(locale)),
    draftMode,
  )

  return Promise.all(
    entries.map(async (entry) => {
      const {
        system: { id },
        title,
        slug,
        seoTitle,
        seoDescription,
        seoKeywords,
        seoImage,
        seoNoIndex,
        components: rawComponents = [],
      } = entry

      const alternates = locales?.length ? await getAlternates(PageContentType.landingPage, id, locale, locales) : []
      const components = await mapComponents(rawComponents as Camelize<ComponentItem>[], locale, draftMode)
      return {
        id,
        title: title.value,
        locale,
        slug: slug.value,
        alternates,
        seo: mapSeo({
          seoTitle,
          seoDescription,
          seoKeywords,
          seoImage,
          seoNoIndex,
        }),
        components,
      }
    }),
  )
}

export const getLandingPage: GetLandingPage = async (slug, locale, locales, draftMode = false) => {
  const landingPage = (
    await getLandingPages((q) => q.equalsFilter('elements.slug', slug), locale, locales, draftMode)
  )[0]

  return landingPage
}

export const getLandingPagesForIndexing: GetPagesForIndexing = async (locales, { publishedSince } = {}) => {
  return forLocales(locales, async (locale) => {
    const landingPages = await getLandingPages(
      (q) => {
        return getIndexingParams(q, publishedSince)
      },
      locale,
      undefined,
      false,
    )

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
    q.languageParameter(locale).elementsParameter(['link']),
  )

  const slugs = entries
    .map((x) => camelize(x.link?.value[0]?.elements.referenceLink))
    .filter(isDefined)
    .map((x) => mapInternalLink(x))
    .map((x) => x.href)

  return new Set(slugs)
}
