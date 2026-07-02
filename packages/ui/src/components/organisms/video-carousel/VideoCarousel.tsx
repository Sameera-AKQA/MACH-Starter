import { VideoCarouselProps } from '@repo/core/types'

import Carousel from '@repo/ui/components/molecules/carousel/Carousel'
import SingleVideo from '@repo/ui/components/molecules/single-video/SingleVideo'

const VideoCarousel = ({ videos }: VideoCarouselProps): JSX.Element => {
  const content = videos.map((video, index) => {
    return (
      <div key={index} className="keen-slider__slide">
        <SingleVideo video={video} removeMargin={true} previewDetails={video.previewDetails} />
      </div>
    )
  })

  return (
    <Carousel className="mb-12" isDragEnabled={false}>
      {content}
    </Carousel>
  )
}

export default VideoCarousel
