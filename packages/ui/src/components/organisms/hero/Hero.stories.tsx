import { Meta, StoryObj } from '@storybook/react'

import Hero from './Hero'

const meta: Meta<typeof Hero> = {
  title: 'organisms/Hero',
  component: Hero,
}

export default meta

type Story = StoryObj<typeof Hero>

const videoUrl = 'https://www.youtube.com/watch?v=731TiAMJLYg'

const imageUrl = 'https://i.ytimg.com/vi_webp/731TiAMJLYg/maxresdefault.webp'

const videoThumbnail = {
  url: imageUrl,
  contentType: 'image/jpeg',
  alt: 'image alt text',
}

export const HorizontalDefault: Story = {
  args: {
    title: 'Yolo ipsum dolor sit amet, consectetur adipiscing elit.',
    body: 'Ut ac suscipit leo. Carpe diem vulputate est nec commodo rutrum. Pellentesque mattis convallis nisi eu and I ain’t stoppin until the swear jar’s full. Ut rhoncus velit at mauris interdum, fringilla dictum neque rutrum.',
    layout: 'columns',
  },
}

export const HorizontalImage: Story = {
  args: {
    ...HorizontalDefault.args,
    media: {
      url: imageUrl,
      alt: 'alt text',
      contentType: 'image/png',
      width: 870,
      height: 795,
    },
  },
}

export const HorizontalVideo: Story = {
  args: {
    ...HorizontalDefault.args,
    media: {
      videoUrl,
    },
  },
}

export const HorizontalVideoDarkPlay: Story = {
  args: {
    ...HorizontalVideo.args,
    media: { videoUrl, displayDarkPlayIcon: true },
  },
}

export const HorizontalVideoAutoplay: Story = {
  args: {
    ...HorizontalVideo.args,
    media: {
      autoPlay: true,
      videoUrl,
    },
  },
}

export const HorizontalVideoLoopingAutoplay: Story = {
  args: {
    ...HorizontalVideo.args,
    media: {
      autoPlay: true,
      loop: true,
      videoUrl,
    },
  },
}

export const HorizontalVideoWithThumbnail: Story = {
  args: {
    ...HorizontalVideo.args,
    media: {
      videoUrl,
      thumbnail: videoThumbnail,
    },
  },
}

export const HorizontalVideoThumbnailDarkPlay: Story = {
  args: {
    ...HorizontalVideo.args,
    media: {
      displayDarkPlayIcon: true,
      videoUrl,
      thumbnail: videoThumbnail,
    },
  },
}

export const VerticalDefault: Story = {
  args: {
    ...HorizontalDefault.args,
    layout: 'stacked',
  },
}

export const VerticalImage: Story = {
  args: {
    ...HorizontalImage.args,
    layout: 'stacked',
  },
}

export const VerticalVideo: Story = {
  args: {
    ...HorizontalVideo.args,
    layout: 'stacked',
  },
}

export const VerticalVideoDarkPlay: Story = {
  args: {
    ...HorizontalVideoDarkPlay.args,
    layout: 'stacked',
  },
}

export const VerticalVideoAutoplay: Story = {
  args: {
    ...HorizontalVideoAutoplay.args,
    layout: 'stacked',
  },
}

export const VerticalVideoLoopingAutoplay: Story = {
  args: {
    ...HorizontalVideoLoopingAutoplay.args,
    layout: 'stacked',
  },
}

export const VerticalVideoWithThumbnail: Story = {
  args: {
    ...HorizontalVideoWithThumbnail.args,
    layout: 'stacked',
  },
}

export const VerticalVideoThumbnailDarkPlay: Story = {
  args: {
    ...HorizontalVideoThumbnailDarkPlay.args,
    layout: 'stacked',
  },
}
