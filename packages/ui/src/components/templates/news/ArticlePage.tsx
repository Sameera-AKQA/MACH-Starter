import { getTranslations } from 'next-intl/server'

import type { ArticlePageData } from '@repo/core/types'
import { formatPublishedDate } from '@repo/core/utils/date'
import { UiMessageFormatter } from '@repo/core/utils/ui-messages'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import Breadcrumbs from '@repo/ui/components/molecules/breadcrumbs/Breadcrumbs'
import RelatedContent from '@repo/ui/components/organisms/related-content/RelatedContent'
import Dynamic from '@repo/ui/components/utils/composites/Dynamic'
import { ImageContextProvider } from '@repo/ui/contexts/ImageContext'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'
import { maxWidth } from '@repo/ui/utils/screens'

import ArticlePageClient from './ArticlePageClient'
import { buildArticleBreadcrumbs } from './NewsLandingPage.utils'

export type ArticlePageProps = ArticlePageData & {
  pageUrl: string
}

const ArticlePage = async ({
  title,
  author,
  publishedDate,
  intro,
  components,
  relatedContent,
  pageUrl,
  category,
  locale,
  previewDetails,
}: ArticlePageProps): Promise<JSX.Element> => {
  const formatMessage = await getTranslations()

  const format: UiMessageFormatter = (key, variables) =>
    variables ? formatMessage(key as string, variables) : formatMessage(key as string)

  const breadcrumbParents = buildArticleBreadcrumbs(format, category)
  const formattedPublishedDate = formatPublishedDate(publishedDate, locale)

  return (
    <>
      <article className="mx-auto mb-20 max-w-screen-sm md:mb-28">
        <Breadcrumbs parents={breadcrumbParents} />
        <Heading size="5xl" as="h1" {...getPreviewEditTags(previewDetails, 'title')}>
          {title}
        </Heading>
        <p className="mb-8 flex items-center">
          {author && (
            <span className="mr-6 text-lg" {...getPreviewEditTags(previewDetails, 'author')}>
              {formatMessage('by')} {author}
            </span>
          )}
          <time className="text-base text-grey-500" dateTime={publishedDate}>
            {formattedPublishedDate}
          </time>
        </p>
        <ArticlePageClient pageUrl={pageUrl}>
          <p className="mb-8" {...getPreviewEditTags(previewDetails, 'intro')}>
            {intro}
          </p>
          <ImageContextProvider sizes={`${maxWidth.sm} 100vw, 640px`}>
            {components.length > 0 && <Dynamic components={components} />}
          </ImageContextProvider>
        </ArticlePageClient>
      </article>
      {relatedContent && <RelatedContent {...relatedContent} />}
    </>
  )
}

export default ArticlePage
