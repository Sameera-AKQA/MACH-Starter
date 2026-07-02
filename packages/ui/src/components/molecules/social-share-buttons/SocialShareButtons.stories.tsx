import { Meta, StoryObj } from '@storybook/react'

import SocialShareButtons from './SocialShareButtons'

const meta: Meta<typeof SocialShareButtons> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/SocialShareButtons',
  component: SocialShareButtons,
}

export default meta

type Story = StoryObj<typeof SocialShareButtons>

export const Default: Story = {
  args: {
    url: 'https://example.com/some-path?some-query=param',
  },
}
