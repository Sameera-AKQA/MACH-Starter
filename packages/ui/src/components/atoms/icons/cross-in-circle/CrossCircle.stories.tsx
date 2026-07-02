import { Meta, StoryObj } from '@storybook/react'

import CrossCircle from './CrossCircle'

const meta: Meta<typeof CrossCircle> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/icons/CrossCircle',
  component: CrossCircle,
}

export default meta

type Story = StoryObj<typeof CrossCircle>

export const Default: Story = {}
