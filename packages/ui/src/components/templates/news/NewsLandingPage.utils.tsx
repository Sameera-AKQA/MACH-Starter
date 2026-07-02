import { NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import { Category, LinkData } from '@repo/core/types'
import { UiMessageFormatter } from '@repo/core/utils/ui-messages'

export interface NewsLandingPageLabels {
  filterByCategory: string
  by: string
  readMore: string
  resultCountText: string
}

export function buildArticleBreadcrumbs(format: UiMessageFormatter, category?: Category): LinkData[] {
  const parents: LinkData[] = [
    {
      title: format('home'),
      href: '/',
    },
    {
      title: format('news'),
      href: NEWS_PAGE_SLUG,
    },
  ]

  if (category) {
    parents.push({
      title: category.title,
      href: `${NEWS_PAGE_SLUG}/${category.key}`,
    })
  }

  return parents
}

export function buildNewsLandingBreadcrumbs(
  format: UiMessageFormatter,
  title: string,
  currentCategoryKey?: string,
): LinkData[] {
  let parents: LinkData[] = [
    {
      title: format('home'),
      href: '/',
    },
  ]

  if (currentCategoryKey) {
    parents = [...parents, { title, href: NEWS_PAGE_SLUG }]
  }

  return parents
}

export function buildNewsLandingPageLabels(
  format: UiMessageFormatter,
  totalArticleCount: number,
): NewsLandingPageLabels {
  const resultTerm = totalArticleCount !== 1 ? format('results') : format('result')

  return {
    filterByCategory: format('filterByCategory'),
    by: format('by'),
    readMore: format('readMore'),
    resultCountText: `${totalArticleCount} ${resultTerm}`,
  }
}
