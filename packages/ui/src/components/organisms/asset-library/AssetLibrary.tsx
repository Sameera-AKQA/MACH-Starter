import clsx from 'clsx'
import { getLocale, getTranslations } from 'next-intl/server'

import { AssetLibraryProps } from '@repo/core/types'
import { formatFileSize } from '@repo/core/utils/file-size'

import ArrowVertical from '@repo/ui/components/atoms/icons/arrow-vertical/ArrowVertical'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

function getExtension(filename: string): string {
  const extension = filename.split('.').pop()

  return extension === filename ? '' : extension?.toUpperCase() ?? ''
}

const AssetLibrary = async ({
  heading,
  body,
  assets,
  isFirstComponent,
  previewDetails,
}: AssetLibraryProps): Promise<JSX.Element> => {
  const formatMessage = await getTranslations()
  const locale = await getLocale()
  const downloadLinkLabel = formatMessage('downloadLink')

  return (
    <div className="mb-20 flex flex-col md:mb-24 md:flex-row">
      <div
        className={clsx(
          'flex basis-[45%] flex-col items-start md:mr-6 md:mb-0 lg:mr-8 xl:mr-12',
          body ? 'mb-12' : 'mb-4',
        )}
      >
        <Heading size="5xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'heading')}>
          {heading}
        </Heading>
        {body && (
          <Heading size="subheading" {...getPreviewEditTags(previewDetails, 'body')}>
            {body}
          </Heading>
        )}
      </div>
      <div className="flex flex-shrink-0 basis-[55%] flex-col">
        {assets &&
          assets.length > 0 &&
          assets.map(
            (
              { heading: assetHeading, body: assetBody, file, previewDetails: assetPreviewDetails },
              index,
              assetsList,
            ) => {
              const isBodyProvided = !!assetBody
              const displayFileSize = formatFileSize(Number(file.fileSize), locale)

              return (
                <div
                  key={`asset-item-${index}`}
                  className={clsx(
                    !(index === assetsList.length - 1) && 'border-grey-200 border-b ',
                    index === 0 && 'pt-0 md:pt-0',
                    index === assetsList.length - 1 && 'pb-0 md:pb-0',
                    'flex justify-between py-5 md:py-8',
                    isBodyProvided ? 'flex-col items-start' : 'flex-col items-start md:flex-row md:items-center',
                  )}
                >
                  <Heading
                    size="3xl"
                    className={clsx(isBodyProvided ? 'mb-2' : 'mb-4 md:mb-0 md:mr-4 md:w-3/5 lg:mr-6 xl:mr-8')}
                    {...getPreviewEditTags(assetPreviewDetails, 'heading')}
                  >
                    {assetHeading}
                  </Heading>
                  <div
                    className={clsx(
                      'flex flex-col items-baseline justify-between md:flex-row',
                      isBodyProvided ? 'md:w-full' : 'md:w-2/5',
                    )}
                  >
                    {assetBody && (
                      <p
                        className="mb-4 text-base md:mb-0 md:mr-4 md:w-3/5 xl:mr-8"
                        {...getPreviewEditTags(assetPreviewDetails, 'body')}
                      >
                        {assetBody}
                      </p>
                    )}
                    <div className={clsx('flex items-start justify-between', isBodyProvided ? 'md:w-2/5' : 'w-full')}>
                      <Link
                        ariaLabel={`download-${file.title}`}
                        className="md:order-last"
                        intent="ctaDownload"
                        href={file.url}
                      >
                        <span className="inline md:hidden lg:inline">{downloadLinkLabel}</span>
                        <ArrowVertical className="hidden md:inline lg:hidden" />
                      </Link>
                      <p className="text-grey-500 mx-6 max-w-[48px] flex-shrink-0 overflow-hidden text-ellipsis text-sm md:mx-0 md:w-12">
                        {getExtension(file.fileName)}
                      </p>
                      <p className="text-grey-500 max-w-[56px] flex-shrink-0 overflow-hidden text-ellipsis text-sm md:mx-3 md:w-14 lg:mx-4 xl:mx-6">
                        {displayFileSize}
                      </p>
                    </div>
                  </div>
                </div>
              )
            },
          )}
      </div>
    </div>
  )
}

export default AssetLibrary
