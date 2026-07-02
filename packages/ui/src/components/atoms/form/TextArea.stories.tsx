import { Meta, StoryObj } from '@storybook/react'

import TextArea from './TextArea'

const meta: Meta<typeof TextArea> = {
  title: 'atoms/form/TextArea',
  component: TextArea,
}

export default meta

type Story = StoryObj<typeof TextArea>

export const Default: Story = {
  args: {
    id: 'id-textarea-input',
    name: 'message',
    label: 'Your Message Label',
    placeholder: 'Your Message Placeholder',
    className: '',
  },
}
