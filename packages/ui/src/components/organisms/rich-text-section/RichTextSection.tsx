import clsx from 'clsx'

import { RichTextSectionProps } from '@repo/core/types'

import RichText from '@repo/ui/components/molecules/rich-text/RichText'
import SingleImage from '@repo/ui/components/molecules/single-image/SingleImage'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'
import { minWidth } from '@repo/ui/utils/screens'

export default function RichTextSection({
  node,
  image,
  imageCaption,
  imageAspectRatio,
  imageAlignment: imageAligment = 'right',
  hideImageOnMobile = false,
  isFirstComponent,
  previewDetails,
}: RichTextSectionProps): JSX.Element {
  if (!image) {
    return (
      <div {...getPreviewEditTags(previewDetails, 'content')}>
        <RichText node={node} isFirstComponent={isFirstComponent} />
      </div>
    )
  }
  return (
    <section className={clsx('lg:-mx-4 lg:flex xl:-mx-8', imageAligment === 'left' && 'flex-row-reverse')}>
      <div className="flex-1 lg:mx-4 xl:mx-8" {...getPreviewEditTags(previewDetails, 'content')}>
        <RichText node={node} />
      </div>
      <SingleImage
        className={clsx('flex-1 lg:mx-4 xl:mx-8', hideImageOnMobile && 'hidden lg:block')}
        image={image}
        previewDetails={previewDetails}
        withCaption={!!imageCaption}
        caption={imageCaption}
        aspectRatio={imageAspectRatio || 'original'}
        sizes={`${minWidth.lg} 50vw, 100vw`}
      />
    </section>
  )
}
