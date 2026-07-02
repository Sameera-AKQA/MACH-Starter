import { Meta, StoryObj } from '@storybook/react'

import SelectedTick from './SelectedTick'

const meta: Meta<typeof SelectedTick> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/icons/SelectedTick',
  component: SelectedTick,
}

export default meta

type Story = StoryObj<typeof SelectedTick>

export const Default: Story = {
  args: {},
}
