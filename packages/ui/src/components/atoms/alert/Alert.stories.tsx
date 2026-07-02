import { Meta, StoryObj } from '@storybook/react'

import Alert from './Alert'

const meta: Meta<typeof Alert> = {
  title: 'atoms/Alert',
  component: Alert,
}

export default meta

type Story = StoryObj<typeof Alert>

export const SuccessMessage: Story = {
  args: {
    message: 'Your request was submitted successfully.',
  },
}

export const ErrorMessage: Story = {
  args: {
    intent: 'error',
    message: "Sorry the request didn't go through. Please try again.",
  },
}
