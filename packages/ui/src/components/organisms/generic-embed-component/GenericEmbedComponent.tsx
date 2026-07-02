import { GenericEmbedComponentProps } from '@repo/core/types'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const GenericEmbedComponent = ({
  heading,
  url,
  allowFullScreen = true,
  isFirstComponent,
  previewDetails,
}: GenericEmbedComponentProps): JSX.Element => {
  if (!url) return <></>

  return (
    <section className="w-full my-6 md:my-8">
      {heading && (
        <Heading size="5xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'heading')}>
          {heading}
        </Heading>
      )}
      <div className="h-screen">
        <iframe
          src={url}
          height="100%"
          width="100%"
          title={heading}
          aria-label={heading}
          allowFullScreen={allowFullScreen}
        />
      </div>
    </section>
  )
}

export default GenericEmbedComponent
