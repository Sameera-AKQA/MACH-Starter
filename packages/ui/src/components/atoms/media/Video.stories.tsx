import { Meta, StoryObj } from '@storybook/react'

import Video from './Video'

const meta: Meta<typeof Video> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/media/Video',
  component: Video,
}

export default meta

type Story = StoryObj<typeof Video>

const videoUrl = 'https://www.youtube.com/watch?v=QPkyQTj3jz0&list=PLMPNfilir4fxBKI_sqtFFaQgwIART_2Zg'
const imageUrl = 'https://picsum.photos/1280/720'

export const Default: Story = {
  args: {
    videoUrl: videoUrl,
  },
}

export const DefaultDark: Story = {
  args: {
    videoUrl: videoUrl,
    displayDarkPlayIcon: true,
  },
}

export const Thumbnail: Story = {
  args: {
    videoUrl: videoUrl,
    thumbnail: {
      url: imageUrl,
      contentType: 'image/jpeg',
      alt: 'Alt text',
    },
  },
}

export const ThumbnailDark: Story = {
  args: {
    videoUrl: videoUrl,
    displayDarkPlayIcon: true,
    thumbnail: {
      url: imageUrl,
      contentType: 'image/jpeg',
      alt: 'Alt text',
    },
  },
}

export const Autoplay: Story = {
  args: {
    autoPlay: true,
    videoUrl: videoUrl,
  },
}

export const LoopingAutoplay: Story = {
  args: {
    autoPlay: true,
    loop: true,
    videoUrl: videoUrl,
  },
}
