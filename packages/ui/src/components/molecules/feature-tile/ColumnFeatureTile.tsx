import clsx from 'clsx'

import { FeatureItem } from '@repo/core/types'

import Image from '@repo/ui/components/atoms/image/Image'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'
import { maxWidth } from '@repo/ui/utils/screens'

export interface ColumnFeatureTileProps extends FeatureItem {
  columnCount?: 2 | 3
  priorityImage?: boolean
}

const ColumnFeatureTile = ({
  title,
  body,
  image,
  link,
  previewDetails,
  columnCount = 2,
  priorityImage,
}: ColumnFeatureTileProps): JSX.Element => {
  return (
    <div
      className={clsx(
        'mb-8 flex w-full flex-col md:mb-16',
        columnCount === 2 && 'md:w-[47.5%]',
        columnCount === 3 && 'md:w-[30%]',
      )}
    >
      <div {...getPreviewEditTags(previewDetails, 'image')}>
        <Image
          {...image}
          className="mb-2 h-[360px] md:mb-3"
          svgClassName="w-full"
          sizes={`${maxWidth.md} 100vw, ${columnCount === 3 ? '33vw' : '50vw'}`}
          priority={priorityImage}
        />
      </div>
      <div className={clsx(` p-8  grow`)}>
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
          <Link
            href={link.href}
            intent="cta"
            textColorOverride={`border-inherit`}
            {...getPreviewEditTags(link.previewDetails, 'title')}
          >
            {link.title}
          </Link>
        )}
      </div>
    </div>
  )
}

export default ColumnFeatureTile
