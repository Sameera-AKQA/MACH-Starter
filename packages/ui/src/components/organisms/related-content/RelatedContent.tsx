'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'

import { RelatedContentProps } from '@repo/core/types'

import Image from '@repo/ui/components/atoms/image/Image'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import Carousel from '@repo/ui/components/molecules/carousel/Carousel'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const RelatedContent = ({ title, items, isFirstComponent, previewDetails }: RelatedContentProps): JSX.Element => {
  const TABLET_COUNT = 2
  const DESKTOP_COUNT = 4
  const [width, setWidth] = useState(0)
  const isTabletView = width < 1024 && width > 768

  const handleBreakpointChange = () => {
    setWidth(window.innerWidth)
  }

  useEffect(() => {
    window.addEventListener('resize', handleBreakpointChange)
    return () => {
      window.removeEventListener('resize', handleBreakpointChange)
    }
  }, [])

  const isCarouselDisplay = items.length > DESKTOP_COUNT || (items.length > TABLET_COUNT && isTabletView)

  const content = items.map((item, index) => {
    const { image, title: itemTitle, body, link, previewDetails: itemPreviewDetails } = item
    return (
      <div
        key={index}
        className={clsx(
          'flex flex-col',
          !isCarouselDisplay && 'mb-8 md:mr-8 md:mb-0 md:w-[48%] md:last-of-type:mr-0 lg:w-[23%]',
          isCarouselDisplay && 'keen-slider__slide',
        )}
      >
        <div {...getPreviewEditTags(itemPreviewDetails, 'image')}>
          <Image
            {...image}
            className="mb-2 h-[192px]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className={` p-8 grow`}>
          <div className="h-full text-base">
            <h2 className="mb-4 text-xl font-semibold" {...getPreviewEditTags(itemPreviewDetails, 'title')}>
              {itemTitle}
            </h2>
            <p className="mb-8" {...getPreviewEditTags(itemPreviewDetails, 'body')}>
              {body}
            </p>
            {link && (
              <Link
                href={link.href}
                className={clsx('font-medium text-primary-600')}
                {...getPreviewEditTags(link.previewDetails, 'title')}
              >
                {link.title}
              </Link>
            )}
          </div>
        </div>
      </div>
    )
  })

  if (items.length === 0) {
    return <></>
  }

  return (
    <section className="mb-12 md:mb-32">
      {title && (
        <Heading size="3xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
          {title}
        </Heading>
      )}
      {isCarouselDisplay ? (
        <Carousel tabletDisplayCount={TABLET_COUNT} desktopDisplayCount={DESKTOP_COUNT}>
          {content}
        </Carousel>
      ) : (
        <div
          className={clsx(
            'flex flex-col md:flex-row',
            (items.length === 4 || (isTabletView && items.length === 2)) && 'justify-between',
          )}
        >
          {content}
        </div>
      )}
    </section>
  )
}

export default RelatedContent
