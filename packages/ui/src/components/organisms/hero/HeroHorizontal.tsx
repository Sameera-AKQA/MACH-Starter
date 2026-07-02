import { HeroProps } from '@repo/core/types'

import Divider from '@repo/ui/components/atoms/divider/Divider'
import Image from '@repo/ui/components/atoms/image/Image'
import Video from '@repo/ui/components/atoms/media/Video'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'
import { maxWidth } from '@repo/ui/utils/screens'

const HeroHorizontal = ({ title, body, media, isFirstComponent, previewDetails }: HeroProps): JSX.Element => {
  return (
    <section className="flex flex-col">
      <div className="flex flex-col space-y-8 md:flex-row md:justify-between md:items-center md:space-y-0 md:space-x-1 lg:space-x-6">
        {/* Heading & description Container */}
        <div className="max-w-[832px] md:mr-1 md:mt-4 lg:mr-6 lg:mt-12">
          <div className="flex flex-col items-start space-y-1 lg:space-y-2">
            <Heading size="5xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
              {title}
            </Heading>
            <Heading size="subheading" {...getPreviewEditTags(previewDetails, 'body')}>
              {body}
            </Heading>
          </div>
        </div>
        {/* Media Container */}
        {media ? (
          <>
            {'videoUrl' in media ? (
              <div className="md:min-w-[47.5%]" {...getPreviewEditTags(previewDetails, 'media')}>
                <Video
                  videoUrl={media.videoUrl}
                  displayDarkPlayIcon={media.displayDarkPlayIcon}
                  autoPlay={media.autoPlay}
                  loop={media.loop}
                  thumbnail={media.thumbnail}
                  imageConfig={{
                    priority: isFirstComponent,
                    sizes: `${maxWidth.md} 100vw, 50vw`,
                  }}
                />
              </div>
            ) : (
              <div className="md:min-w-[47.5%]" {...getPreviewEditTags(previewDetails, 'media')}>
                <Image
                  {...media}
                  className="h-[274px] w-full md:h-[405px]"
                  sizes={`${maxWidth.md} 100vw, 50vw`}
                  priority={isFirstComponent}
                  maxHeight={405}
                />
              </div>
            )}
          </>
        ) : (
          <></>
        )}
      </div>

      {/* Divider */}
      <Divider className="mt-8 xl:mt-12" />
    </section>
  )
}

export default HeroHorizontal
