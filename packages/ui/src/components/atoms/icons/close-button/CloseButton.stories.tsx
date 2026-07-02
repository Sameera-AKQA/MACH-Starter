import { Meta, StoryObj } from '@storybook/react'

import CloseButton from './CloseButton'

const meta: Meta<typeof CloseButton> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/icons/CloseButton',
  component: CloseButton,
}

export default meta

type Story = StoryObj<typeof CloseButton>

export const Default: Story = {
  args: {},
}
