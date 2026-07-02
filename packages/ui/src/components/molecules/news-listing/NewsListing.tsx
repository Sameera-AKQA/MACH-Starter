import { getTranslations } from 'next-intl/server'
import { Fragment } from 'react'

import { NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import { NewsListingProps } from '@repo/core/types'
import { UiMessageFormatter } from '@repo/core/utils/ui-messages'

import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

import { formatRelativeDateLabel } from './NewsListing.utils'

const NewsListing = async ({
  heading,
  description,
  latestArticles,
  isFirstComponent,
  previewDetails,
}: NewsListingProps): Promise<JSX.Element> => {
  const formatMessage = await getTranslations()

  const format: UiMessageFormatter = (key, variables) =>
    variables ? formatMessage(key as string, variables) : formatMessage(key as string)

  if (latestArticles.length === 0) {
    return <></>
  }

  return (
    <section className="flex flex-col justify-between pb-12 md:flex-row md:pb-24">
      <div className="mb-12 md:w-[43%]">
        <Heading size="6xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'heading')}>
          {heading}
        </Heading>
        {description && (
          <p className="text-xl" {...getPreviewEditTags(previewDetails, 'description')}>
            {description}
          </p>
        )}
        <Link href={NEWS_PAGE_SLUG} intent="cta" className="mt-8">
          {formatMessage('viewAllNews')}
        </Link>
      </div>
      <div className="md:w-[53%]">
        {latestArticles.map((article, index) => {
          const { title, intro, author, url, category, publishedDate, previewDetails: articlePreviewDetails } = article
          const relativeDateLabel = formatRelativeDateLabel(format, publishedDate)

          return (
            <Fragment key={index}>
              <div className="flex flex-col justify-between md:flex-row md:items-center">
                <div className="w-full md:w-[70%]">
                  <Heading size="3xl" {...getPreviewEditTags(articlePreviewDetails, 'title')}>
                    {title}
                  </Heading>
                  {intro && (
                    <p className="mb-4 md:mb-[18px]" {...getPreviewEditTags(articlePreviewDetails, 'intro')}>
                      {intro}
                    </p>
                  )}
                  <div className="md:flex">
                    <div className="mb-4 flex md:mb-0">
                      {author && (
                        <p {...getPreviewEditTags(articlePreviewDetails, 'author')}>
                          {formatMessage('by')} {author},&nbsp;
                        </p>
                      )}
                      {relativeDateLabel && <p className="mr-6">{relativeDateLabel}</p>}
                    </div>
                    {category && (
                      <p className="bg-grey-100 mb-4 w-fit rounded-md px-2.5 py-0.5 text-xs md:mb-0">
                        {category.title}
                      </p>
                    )}
                  </div>
                </div>

                <Link href={url} intent="ctaDownload" className="h-fit w-fit">
                  {formatMessage('readMore')}
                </Link>
              </div>
              <hr className="border-grey-200 my-6 last:hidden md:my-8" />
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}

export default NewsListing
