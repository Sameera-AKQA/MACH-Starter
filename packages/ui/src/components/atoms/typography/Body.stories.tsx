import { Meta, StoryObj } from '@storybook/react'

import Body from './Body'

const meta: Meta<typeof Body> = {
  title: 'atoms/typography/Body',
  component: Body,
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
}

export default meta

type Story = StoryObj<typeof Body>

export const Button: Story = {
  args: {
    size: 'button',
    children: 'This is body text sample',
  },
}

export const Caption: Story = {
  args: {
    size: 'caption',
    children: 'This is body text sample',
  },
}

export const NumberedCaption: Story = {
  args: {
    size: 'numbered-caption',
    children: '1',
  },
}

export const Label: Story = {
  args: {
    size: 'label',
    children: 'This is body text sample',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'This is body text sample',
  },
}

export const SmallBold: Story = {
  args: {
    size: 'sm-bold',
    children: 'This is body text sample',
  },
}

export const Medium: Story = {
  args: {
    size: 'md',
    children: 'This is body text sample',
  },
}

export const MediumBold: Story = {
  args: {
    size: 'md-bold',
    children: 'This is body text sample',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'This is body text sample',
  },
}

export const LargeBold: Story = {
  args: {
    size: 'lg-bold',
    children: 'This is body text sample',
  },
}

export const LargeResponsive: Story = {
  args: {
    size: 'lg-responsive',
    children: 'This is body text sample',
  },
}
