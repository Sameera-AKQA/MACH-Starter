import { Meta, StoryObj } from '@storybook/react'

import { FeatureItem, FeaturesProps } from '@repo/core/types'

import Features from './Features'

function createFeatureItems(numberOfItems: number): FeatureItem[] {
  return Array.from({ length: numberOfItems }, () => ({
    title: 'Australia country program',
    body: 'Supporting Indigenous peoples in their drive towards effective governance and self-determination, and enabling young people to fulfill their potential.',
    image: {
      url: 'https://images.unsplash.com/photo-1526515579900-98518e7862cc',
      alt: 'A field of kangaroos',
      contentType: 'image/jpeg',
    },
    link: {
      href: '/australia-country-program',
      title: 'Learn more',
    },
  }))
}

const content: FeaturesProps = {
  title: 'Sample features',
  layout: 'columns',
  items: createFeatureItems(3),
}

const meta: Meta<typeof Features> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'organisms/Features',
  component: Features,
}

export default meta

type Story = StoryObj<typeof Features>

export const Columns: Story = {
  args: { ...content },
}

export const Stacked: Story = {
  args: { ...content, layout: 'stacked' },
}
