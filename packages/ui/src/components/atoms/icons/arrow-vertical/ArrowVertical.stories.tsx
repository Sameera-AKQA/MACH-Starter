import { Meta, StoryObj } from '@storybook/react'

import ArrowVertical from './ArrowVertical'

const meta: Meta<typeof ArrowVertical> = {
  title: 'atoms/icons/ArrowVertical',
  component: ArrowVertical,
}

export default meta

type Story = StoryObj<typeof ArrowVertical>

export const Up: Story = {
  args: {
    direction: 'up',
  },
}

export const Down: Story = {
  args: {},
}
