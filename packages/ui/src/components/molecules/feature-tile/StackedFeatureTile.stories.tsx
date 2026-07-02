import { Meta, StoryObj } from '@storybook/react'

import StackedFeatureTile from './StackedFeatureTile'

const meta: Meta<typeof StackedFeatureTile> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/FeatureTile',
  component: StackedFeatureTile,
}

export default meta

type Story = StoryObj<typeof StackedFeatureTile>

export const Stacked: Story = {
  args: {
    title: 'Australia country program',
    body: 'Supporting Indigenous peoples in their drive towards effective governance and self-determination, and enabling young people to fulfill their potential.',
    image: {
      url: 'https://images.unsplash.com/photo-1526515579900-98518e7862cc',
      alt: 'A field of kangaroos',
      contentType: 'image/jpeg',
      width: 1080,
      height: 730,
    },
    link: {
      href: '/australia-country-program',
      title: 'Learn more',
    },
  },
}
