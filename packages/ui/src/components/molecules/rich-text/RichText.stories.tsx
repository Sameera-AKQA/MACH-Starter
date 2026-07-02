import { Meta, StoryObj } from '@storybook/react'

import RichText from './RichText'
import { RICH_TEXT_EXAMPLE } from './RichText.example'

const meta: Meta<typeof RichText> = {
  title: 'molecules/RichText',
  component: RichText,
}

export default meta

type Story = StoryObj<typeof RichText>

export const KitchenSink: Story = {
  args: {
    node: RICH_TEXT_EXAMPLE,
  },
}
