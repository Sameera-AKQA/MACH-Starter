import { IndexDocument, IndexingPageData } from '@repo/core/types'
import { isTruthy } from '@repo/core/utils/guards'
import { extractTextFromComponents } from '@repo/core/utils/search'
import { buildSiteUrl } from '@repo/core/utils/url'

export function getIndexingBasicFields({ id, seo, title, slug, locale, components }: IndexingPageData): IndexDocument {
  const content = extractTextFromComponents(components)
  return {
    objectID: id,
    type: 'page',
    title: seo.title || title,
    description: seo.description || content.split('\n')[0],
    keywords: seo.keywords
      .split(',')
      .map((s) => s.trim())
      .filter(isTruthy),
    url: buildSiteUrl(slug, locale),
    content,
  } as IndexDocument
}
