import { Meta, StoryObj } from '@storybook/react'

import Input from './Input'

const meta: Meta<typeof Input> = {
  title: 'atoms/form/Input',
  component: Input,
}

export default meta

type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    id: 'id-text-input',
    name: 'fullname',
    label: 'Your Name Label',
    placeholder: 'Your Name Placeholder',
    className: '',
  },
}

export const Tel: Story = {
  args: {
    id: 'id-tel-input',
    name: 'phone',
    label: 'Your Phone Label',
    type: 'tel',
    placeholder: 'Your Phone Placeholder',
    className: '',
  },
}

export const Email: Story = {
  args: {
    id: 'id-email-input',
    name: 'email',
    label: 'Your Email Label',
    type: 'email',
    placeholder: 'Your Email Placeholder',
    className: '',
  },
}
