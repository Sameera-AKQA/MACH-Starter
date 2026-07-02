import { Meta, StoryObj } from '@storybook/react'

import ColumnFeatureTile from './ColumnFeatureTile'

const meta: Meta<typeof ColumnFeatureTile> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/FeatureTile',
  component: ColumnFeatureTile,
}

export default meta

type Story = StoryObj<typeof ColumnFeatureTile>

export const Column: Story = {
  args: {
    title: 'Australia country program',
    body: 'Supporting Indigenous peoples in their drive towards effective governance and self-determination, and enabling young people to fulfill their potential.',
    image: {
      url: 'https://images.unsplash.com/photo-1526515579900-98518e7862cc',
      alt: 'A field of kangaroos',
      contentType: 'image/jpg',
    },
    link: {
      href: '/australia-country-program',
      title: 'Australia country program',
    },
  },
}
