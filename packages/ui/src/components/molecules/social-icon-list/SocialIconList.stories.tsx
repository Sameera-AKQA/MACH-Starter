import { Meta, StoryObj } from '@storybook/react'

import SocialIconList from './SocialIconList'

const meta: Meta<typeof SocialIconList> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/SocialIconList',
  component: SocialIconList,
}

export default meta

type Story = StoryObj<typeof SocialIconList>

export const Default: Story = {
  args: {
    items: [
      {
        href: 'https://facebook.com/fontawesome',
        title: 'facebook title',
        type: 'facebook',
      },
      {
        href: 'https://twitter.com/fontawesome',
        title: 'twitter title',
        type: 'twitter',
      },
    ],
  },
}
