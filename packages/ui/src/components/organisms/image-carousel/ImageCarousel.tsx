import { ImageCarouselProps } from '@repo/core/types'

import Carousel from '@repo/ui/components/molecules/carousel/Carousel'
import SingleImage from '@repo/ui/components/molecules/single-image/SingleImage'

const ImageCarousel = ({ items, withCaption, aspectRatio = '16:9' }: ImageCarouselProps): JSX.Element => {
  const content = items.map((item, index) => {
    const { image, caption, previewDetails } = item
    return (
      <div key={index} className="keen-slider__slide">
        <SingleImage
          image={image}
          previewDetails={previewDetails}
          withCaption={withCaption}
          aspectRatio={aspectRatio}
          removeMargin={true}
          caption={caption}
        />
      </div>
    )
  })

  return <Carousel className="mb-12">{content}</Carousel>
}

export default ImageCarousel
