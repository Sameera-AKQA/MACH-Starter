import { Meta, StoryObj } from '@storybook/react'

import StatusIcon from './StatusIcon'

const meta: Meta<typeof StatusIcon> = {
  title: 'atoms/icons/StatusIcon',
  component: StatusIcon,
}

export default meta

type Story = StoryObj<typeof StatusIcon>

export const Info: Story = {
  args: {
    type: 'info',
  },
}

export const Success: Story = {
  args: {
    type: 'success',
  },
}

export const Warning: Story = {
  args: {
    type: 'warning',
  },
}

export const Error: Story = {
  args: {
    type: 'error',
  },
}
