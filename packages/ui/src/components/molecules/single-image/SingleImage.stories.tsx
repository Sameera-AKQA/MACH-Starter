import { Meta, StoryObj } from '@storybook/react'

import SingleImage from './SingleImage'

const meta: Meta<typeof SingleImage> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/SingleImage',
  component: SingleImage,
}

export default meta

type Story = StoryObj<typeof SingleImage>

export const Default: Story = {
  args: {
    image: {
      url: 'https://picsum.photos/1280/720',
      alt: 'Random image',
      contentType: 'image/jpeg',
      width: 1280,
      height: 720,
    },
  },
}

export const OriginalPortraitImage: Story = {
  args: {
    image: {
      url: 'https://picsum.photos/800/1945',
      alt: 'Another random image',
      contentType: 'image/jpeg',
      width: 800,
      height: 1945,
    },
    withCaption: true,
    aspectRatio: 'original',
  },
}
