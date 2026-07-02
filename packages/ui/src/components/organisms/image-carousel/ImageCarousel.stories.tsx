import { Meta, StoryObj } from '@storybook/react'

import { ImageCarouselItemProps } from '@repo/core/types'

import ImageCarousel from './ImageCarousel'

function createImageCarouselItem(noOfItems: number): ImageCarouselItemProps[] {
  return [...Array<number>(noOfItems)].map(() => {
    return {
      image: {
        url: 'https://images.unsplash.com/photo-1526515579900-98518e7862cc?w=1080',
        alt: 'A field of kangaroos',
        contentType: 'image/jpeg',
        width: 1080,
        height: 730,
      },
      caption: 'sample caption',
    }
  })
}

const meta: Meta<typeof ImageCarousel> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'organisms/ImageCarousel',
  component: ImageCarousel,
}

export default meta

type Story = StoryObj<typeof ImageCarousel>

export const DefaultWithCaption: Story = {
  args: {
    items: createImageCarouselItem(3),
    withCaption: true,
  },
}
