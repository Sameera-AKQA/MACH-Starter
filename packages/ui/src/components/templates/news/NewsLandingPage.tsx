import { getLocale, getTranslations } from 'next-intl/server'

import { NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import { NewsLandingPageData } from '@repo/core/types'
import { formatPublishedDate } from '@repo/core/utils/date'
import { UiMessageFormatter } from '@repo/core/utils/ui-messages'

import ChevronHorizontal from '@repo/ui/components/atoms/icons/chevron-horizontal/ChevronHorizontal'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import Breadcrumbs from '@repo/ui/components/molecules/breadcrumbs/Breadcrumbs'
import Paging from '@repo/ui/components/molecules/paging/Paging'
import ThreeColumnLayout from '@repo/ui/components/templates/layout/ThreeColumnLayout'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

import { buildNewsLandingBreadcrumbs, buildNewsLandingPageLabels } from './NewsLandingPage.utils'

export type NewsLandingPageProps = NewsLandingPageData

const NewsLandingPage = async ({
  title,
  categories,
  currentCategoryKey,
  articles,
  pageCount,
  currentPageNumber,
  totalArticleCount,
  previewDetails,
}: NewsLandingPageProps): Promise<JSX.Element> => {
  const formatMessage = await getTranslations()
  const locale = await getLocale()

  const format: UiMessageFormatter = (key, variables) =>
    variables ? formatMessage(key as string, variables) : formatMessage(key as string)

  const breadcrumbParents = buildNewsLandingBreadcrumbs(format, title, currentCategoryKey)
  const labels = buildNewsLandingPageLabels(format, totalArticleCount)
  const currentCategory = categories.find((category) => category.key === currentCategoryKey)

  const getPageUrl = (pageNumber: number): string => {
    let url = NEWS_PAGE_SLUG

    if (currentCategoryKey) {
      url += `/${currentCategoryKey}`
    }

    if (pageNumber > 1) {
      url += `/${pageNumber}`
    }

    return url
  }

  const rightContent = (
    <div className="rounded-md border border-grey-200 px-5 pb-1 pt-5">
      <p className="mb-6 text-sm font-bold uppercase">{labels.filterByCategory}</p>
      <div className="flex flex-wrap">
        {categories.map((category) => {
          return (
            <Link key={category.key} href={`${NEWS_PAGE_SLUG}/${category.key}`} intent="category">
              {category.title}
            </Link>
          )
        })}
      </div>
    </div>
  )

  return (
    <ThreeColumnLayout rightContent={rightContent} className="mb-16">
      <div className="flex items-center">
        <Breadcrumbs parents={breadcrumbParents} />
        <div className="mb-6 hidden items-center md:flex">
          <ChevronHorizontal direction="right" className="h-2.5 w-1.5" />{' '}
          <p className="mx-4 text-sm">{currentCategory ? currentCategory.title : title}</p>
        </div>
      </div>
      <Heading size="5xl" as="h1" {...getPreviewEditTags(previewDetails, 'title')}>
        {title}
      </Heading>
      <p className="mb-10 text-base">{labels.resultCountText}</p>
      <ul>
        {articles.map((article, index) => {
          const {
            title: articleTitle,
            author,
            intro,
            category,
            url,
            publishedDate,
            previewDetails: articlePreviewDetails,
          } = article
          const formattedPublishedDate = formatPublishedDate(publishedDate, locale)

          return (
            <li
              key={`${article.title}-${index}`}
              className="border-b-[1px] border-b-grey-200 py-8 first:pt-0 last:border-b-0"
            >
              <Heading size="2xl" {...getPreviewEditTags(articlePreviewDetails, 'title')}>
                {articleTitle}
              </Heading>
              <div className="mb-4 flex flex-wrap items-center text-sm">
                {author && (
                  <p {...getPreviewEditTags(articlePreviewDetails, 'author')}>
                    {labels.by} {author},&nbsp;
                  </p>
                )}
                {formattedPublishedDate && <p className="mr-4">{formattedPublishedDate}</p>}
                {category && <p className="rounded-md bg-grey-100 px-2.5 py-0.5 text-xs">{category.title}</p>}
              </div>
              {intro && (
                <p className="mb-4 text-base" {...getPreviewEditTags(articlePreviewDetails, 'intro')}>
                  {intro}
                </p>
              )}
              <Link
                href={url}
                className="inline-flex items-center pb-1 text-xl font-semibold leading-none text-primary-600"
              >
                {labels.readMore}
              </Link>
            </li>
          )
        })}
      </ul>
      <Paging pageCount={pageCount} pageNumber={currentPageNumber} getUrl={getPageUrl} />
    </ThreeColumnLayout>
  )
}

export default NewsLandingPage
