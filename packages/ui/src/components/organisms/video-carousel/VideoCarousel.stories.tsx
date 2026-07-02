import { Meta, StoryObj } from '@storybook/react'

import { VideoData } from '@repo/core/types'

import VideoCarousel from './VideoCarousel'

function createVideoCarouselItem(noOfItems: number): VideoData[] {
  const thumbnail = {
    url: 'https://picsum.photos/1280/720',
    contentType: 'image/jpeg',
    alt: 'image alt text',
  }

  return [...Array<number>(noOfItems)].map(() => {
    return {
      videoUrl: 'https://www.youtube.com/watch?v=QPkyQTj3jz0&list=PLMPNfilir4fxBKI_sqtFFaQgwIART_2Zg',
      thumbnail,
    }
  })
}

const meta: Meta<typeof VideoCarousel> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'organisms/VideoCarousel',
  component: VideoCarousel,
}

export default meta

type Story = StoryObj<typeof VideoCarousel>

export const Default: Story = {
  args: {
    videos: createVideoCarouselItem(3),
  },
}
