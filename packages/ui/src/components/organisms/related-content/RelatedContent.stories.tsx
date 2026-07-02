import { Meta, StoryObj } from '@storybook/react'

import { FeatureItem, RelatedContentProps } from '@repo/core/types'

import RelatedContent from './RelatedContent'

function createRelatedContentItem(noOfItems: number): FeatureItem[] {
  return [...Array<number>(noOfItems)].map(() => {
    return {
      title: 'Australia country program',
      body: 'Supporting Indigenous peoples in their drive towards effective governance and self-determination, and enabling young people to fulfill their potential.',
      image: {
        url: 'https://images.unsplash.com/photo-1526515579900-98518e7862cc',
        alt: 'A field of kangaroos',
        contentType: 'image/jpeg',
      },
      link: {
        href: '/australia-country-program',
        title: 'Read more',
      },
    }
  })
}

const lessContent: RelatedContentProps = {
  title: 'Sample Related Content',
  items: createRelatedContentItem(2),
}

const content: RelatedContentProps = {
  title: 'Sample Related Content with Carousel',
  items: createRelatedContentItem(6),
}

const meta: Meta<typeof RelatedContent> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'organisms/RelatedContent',
  component: RelatedContent,
}

export default meta

type Story = StoryObj<typeof RelatedContent>

export const Default: Story = {
  args: { ...lessContent },
}

export const Carousel: Story = {
  args: { ...content },
}
