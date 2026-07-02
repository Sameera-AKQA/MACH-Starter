import clsx from 'clsx'

import { FeatureItem } from '@repo/core/types'

import Image from '@repo/ui/components/atoms/image/Image'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export interface StackedFeatureTileProps extends FeatureItem {
  isEvenNumber?: boolean
  priorityImage?: boolean
}

const StackedFeatureTile = ({
  title,
  body,
  image,
  link,
  previewDetails,
  isEvenNumber = false,
  priorityImage,
}: StackedFeatureTileProps): JSX.Element => {
  return (
    <div
      className={clsx(
        'mb-8 flex flex-col flex-nowrap items-stretch justify-between last:mb-36 md:mb-16',
        !isEvenNumber && 'md:flex-row-reverse',
        isEvenNumber && 'md:flex-row',
      )}
    >
      <div className="relative h-[300px] md:h-auto md:w-3/5" {...getPreviewEditTags(previewDetails, 'image')}>
        <Image
          {...image}
          sizes="60vw"
          className="h-full"
          svgClassName="absolute inset-0 w-full md:object-contain md:object-top"
          objectFit="cover"
          priority={priorityImage}
        />
      </div>

      <div className="w-full h-2 bg-transparent md:h-full md:w-4" />
      <div className={`bg-black p-8 text-white md:h-auto md:min-h-[500px] md:w-2/5`}>
        {title && (
          <Heading size="3xl" {...getPreviewEditTags(previewDetails, 'title')}>
            {title}
          </Heading>
        )}
        {body && (
          <p className="mb-8" {...getPreviewEditTags(previewDetails, 'body')}>
            {body}
          </p>
        )}
        {link && link.title && (
          <Link href={link.href} intent="cta" {...getPreviewEditTags(link.previewDetails, 'title')}>
            {link.title}
          </Link>
        )}
      </div>
    </div>
  )
}

export default StackedFeatureTile
