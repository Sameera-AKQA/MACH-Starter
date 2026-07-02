import { Meta, StoryObj } from '@storybook/react'

import ChevronVertical from './ChevronVertical'

const meta: Meta<typeof ChevronVertical> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/icons/ChevronVertical',
  component: ChevronVertical,
}

export default meta

type Story = StoryObj<typeof ChevronVertical>

export const Up: Story = {
  args: {
    expanded: true,
  },
}

export const Down: Story = {
  args: {
    expanded: false,
  },
}
