import { Meta, StoryObj } from '@storybook/react'
import { ReactNode } from 'react'

import Carousel from './Carousel'

function createCarouselItem(noOfItems: number): ReactNode {
  return [...Array<number>(noOfItems)].map((idx) => {
    return (
      <div key={idx} className="keen-slider__slide">
        Carousel Item {idx}
      </div>
    )
  })
}

const meta: Meta<typeof Carousel> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/Carousel',
  component: Carousel,
}

export default meta

type Story = StoryObj<typeof Carousel>

export const Default: Story = {
  args: {
    children: createCarouselItem(3),
  },
}

export const SingleItem: Story = {
  args: {
    children: createCarouselItem(1),
  },
}
