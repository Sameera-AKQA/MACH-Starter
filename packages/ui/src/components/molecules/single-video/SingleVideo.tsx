import clsx from 'clsx'

import { SingleVideoProps } from '@repo/core/types'

import Video from '@repo/ui/components/atoms/media/Video'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const SingleVideo = ({ video, removeMargin, previewDetails }: SingleVideoProps): JSX.Element => {
  if (!video) {
    return <></>
  }

  return (
    <div className={clsx(!removeMargin && 'mb-14')} {...getPreviewEditTags(previewDetails, 'videoUrl')}>
      <Video
        {...video}
        imageConfig={{
          sizes: '100vw',
        }}
      />
    </div>
  )
}

export default SingleVideo
