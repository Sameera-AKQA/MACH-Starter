import { Meta, StoryObj } from '@storybook/react'

import LinkIcon from './Link'

const meta: Meta<typeof LinkIcon> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/icons/Link',
  component: LinkIcon,
}

export default meta

type Story = StoryObj<typeof LinkIcon>

export const Default: Story = {
  args: {},
}
