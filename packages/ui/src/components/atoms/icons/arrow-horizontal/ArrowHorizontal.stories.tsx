import { Meta, StoryObj } from '@storybook/react'

import ArrowHorizontal from './ArrowHorizontal'

const meta: Meta<typeof ArrowHorizontal> = {
  title: 'atoms/icons/ArrowHorizontal',
  component: ArrowHorizontal,
}

export default meta

type Story = StoryObj<typeof ArrowHorizontal>

export const Left: Story = {
  args: {
    direction: 'left',
  },
}

export const Right: Story = {
  args: {},
}
