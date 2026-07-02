import { Meta, StoryObj } from '@storybook/react'

import ChevronHorizontal from './ChevronHorizontal'

const meta: Meta<typeof ChevronHorizontal> = {
  title: 'atoms/icons/ChevronHorizontal',
  component: ChevronHorizontal,
}

export default meta

type Story = StoryObj<typeof ChevronHorizontal>

export const Left: Story = {
  args: {
    direction: 'left',
  },
}

export const Right: Story = {
  args: {
    direction: 'right',
  },
}
