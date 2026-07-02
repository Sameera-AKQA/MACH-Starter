import { Meta, StoryObj } from '@storybook/react'

import Button from './Button'

const meta: Meta<typeof Button> = {
  title: 'atoms/Button',
  component: Button,
}

export default meta

type Story = StoryObj<typeof Button>

export const Default: Story = {
  args: {
    onClick: () => void 0,
    children: 'Default button',
  },
}

export const FormButton: Story = {
  args: {
    intent: 'form',
    onClick: () => void 0,
    children: 'Submit',
  },
}
