import { Meta, StoryObj } from '@storybook/react'

import SocialIcon from './SocialIcon'

const meta: Meta<typeof SocialIcon> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/SocialIcon',
  component: SocialIcon,
}

export default meta

type Story = StoryObj<typeof SocialIcon>

export const Default: Story = {
  args: {
    href: 'https://facebook.com/some-url',
    title: 'View us on Facebook',
    type: 'facebook',
  },
}
