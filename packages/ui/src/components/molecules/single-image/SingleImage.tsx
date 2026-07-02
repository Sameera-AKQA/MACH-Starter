import clsx from 'clsx'

import { SingleImageProps } from '@repo/core/types'

import Image, { ImageProps } from '@repo/ui/components/atoms/image/Image'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

interface ExtendedSingleImageProps extends SingleImageProps {
  removeMargin?: boolean
  className?: string
  sizes?: ImageProps['sizes']
}
const SingleImage = ({
  id,
  previewDetails,
  image,
  withCaption,
  caption,
  aspectRatio = '16:9',
  removeMargin,
  className,
  sizes,
}: ExtendedSingleImageProps): JSX.Element => {
  const isUsingOriginalSize = aspectRatio === 'original'
  const ratio = aspectRatio.split(':')

  const aspectWidth = ratio[0]
  const aspectHeight = ratio[1]
  return image ? (
    <figure
      id={id}
      className={clsx(!removeMargin && 'mb-14', className)}
      {...getPreviewEditTags(previewDetails, 'image')}
    >
      <Image
        {...image}
        className={clsx('mb-4 w-full', !isUsingOriginalSize && `aspect-w-${aspectWidth} aspect-h-${aspectHeight}`)}
        width={image.width}
        height={image.height}
        sizes={sizes}
        layout={isUsingOriginalSize ? 'responsive' : undefined}
        objectFit={isUsingOriginalSize ? 'contain' : undefined}
      />
      {withCaption && (
        <figcaption className="text-grey-900 text-center text-sm" {...getPreviewEditTags(previewDetails, 'caption')}>
          {caption ?? image.alt}
        </figcaption>
      )}
    </figure>
  ) : (
    <></>
  )
}

export default SingleImage
