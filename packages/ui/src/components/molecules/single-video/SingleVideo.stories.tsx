import { Meta, StoryObj } from '@storybook/react'

import SingleVideo from './SingleVideo'

const meta: Meta<typeof SingleVideo> = {
  title: 'molecules/SingleVideo',
  component: SingleVideo,
}

export default meta

type Story = StoryObj<typeof SingleVideo>

const videoThumbnail = {
  url: 'https://picsum.photos/1280/730',
  contentType: 'image/jpeg',
  alt: 'image alt text',
}

export const Default: Story = {
  args: {
    video: {
      videoUrl: 'https://www.youtube.com/watch?v=QPkyQTj3jz0&list=PLMPNfilir4fxBKI_sqtFFaQgwIART_2Zg&index=9',
      thumbnail: videoThumbnail,
    },
  },
}

export const LoopingAutoplay: Story = {
  args: {
    video: {
      videoUrl: 'https://www.youtube.com/watch?v=QPkyQTj3jz0&list=PLMPNfilir4fxBKI_sqtFFaQgwIART_2Zg&index=9',
      autoPlay: true,
      loop: true,
    },
  },
}
