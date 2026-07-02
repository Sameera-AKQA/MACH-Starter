import { Meta, StoryObj } from '@storybook/react'

import LoadingIndicator from './LoadingIndicator'

const meta: Meta<typeof LoadingIndicator> = {
  title: 'atoms/LoadingIndicator',
  component: LoadingIndicator,
  decorators: [
    (Story) => (
      <div className="grid min-h-screen">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof LoadingIndicator>

export const Default: Story = {
  args: {},
}

export const Smaller: Story = {
  args: {
    size: 50,
  },
}
