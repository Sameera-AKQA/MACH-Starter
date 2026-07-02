import { Meta, StoryObj } from '@storybook/react'

import Tooltip from './Tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'atoms/Tooltip',
  component: Tooltip,
}

export default meta

type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  args: {
    children: 'Some long tooltip text',
    position: 'top',
  },

  decorators: [
    (Story) => (
      <div className="mx-auto mt-40 text-center">
        <span className="relative">
          <Story />
          Target
        </span>
      </div>
    ),
  ],
}
