import { Meta, StoryObj } from '@storybook/react'

import Banner from './Banner'
import { BANNER_BODY_NODE_EXAMPLE } from './BannerBody.example'

const meta: Meta<typeof Banner> = {
  title: 'molecules/Banner',
  component: Banner,
}

export default meta

type Story = StoryObj<typeof Banner>

export const Info: Story = {
  args: {
    type: 'info',
    body: BANNER_BODY_NODE_EXAMPLE,
  },
}

export const Success: Story = {
  args: {
    type: 'success',
    body: BANNER_BODY_NODE_EXAMPLE,
  },
}

export const Warning: Story = {
  args: {
    type: 'warning',
    body: BANNER_BODY_NODE_EXAMPLE,
  },
}

export const Error: Story = {
  args: {
    type: 'error',
    body: BANNER_BODY_NODE_EXAMPLE,
  },
}
