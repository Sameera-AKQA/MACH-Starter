import { HeroProps } from '@repo/core/types'

import Divider from '@repo/ui/components/atoms/divider/Divider'
import Image from '@repo/ui/components/atoms/image/Image'
import Video from '@repo/ui/components/atoms/media/Video'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const HeroVertical = ({ title, body, media, isFirstComponent, previewDetails }: HeroProps): JSX.Element => {
  return (
    <section>
      {/* Heading & description Container */}
      <div className="flex flex-col items-start space-y-1 lg:space-y-2">
        <Heading
          size="5xl"
          isFirstComponent={isFirstComponent}
          className="xl:text-6xl"
          {...getPreviewEditTags(previewDetails, 'title')}
        >
          {title}
        </Heading>
        <Heading size="subheading" className="xl:text-2xl" {...getPreviewEditTags(previewDetails, 'body')}>
          {body}
        </Heading>
      </div>
      {/* Media + Divider */}
      {media ? (
        <div {...getPreviewEditTags(previewDetails, 'media')}>
          {'videoUrl' in media ? (
            <Video
              videoUrl={media.videoUrl}
              displayDarkPlayIcon={media.displayDarkPlayIcon}
              autoPlay={media.autoPlay}
              loop={media.loop}
              thumbnail={media.thumbnail}
              className="mt-8"
              imageConfig={{
                priority: isFirstComponent,
                sizes: '100vw',
              }}
            />
          ) : (
            <Image
              {...media}
              className="mt-8 h-[300px] w-full md:h-[400px]"
              priority={isFirstComponent}
              sizes="100vw"
              maxHeight={400}
            />
          )}
        </div>
      ) : (
        <></>
      )}
      <Divider className="mt-8 xl:mt-12" />
    </section>
  )
}

export default HeroVertical
