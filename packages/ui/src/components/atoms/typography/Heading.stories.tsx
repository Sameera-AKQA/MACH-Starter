import { Meta, StoryObj } from '@storybook/react'

import Heading from './Heading'

const meta: Meta<typeof Heading> = {
  title: 'atoms/typography/Heading',
  component: Heading,
}

export default meta

type Story = StoryObj<typeof Heading>

export const SixXL: Story = {
  name: '6xl',

  args: {
    size: '6xl',
    children: '6xl heading',
  },
}

export const FiveXL: Story = {
  name: '5xl',

  args: {
    size: '5xl',
    children: '5xl heading',
  },
}

export const FourXL: Story = {
  name: '4xl',

  args: {
    size: '4xl',
    children: '4xl heading',
  },
}

export const ThreeXL: Story = {
  name: '3xl',

  args: {
    size: '3xl',
    children: '3xl heading',
  },
}

export const TwoXL: Story = {
  name: '2xl',

  args: {
    size: '2xl',
    children: '2xl heading',
  },
}

export const Large: Story = {
  name: 'lg',

  args: {
    size: 'lg',
    children: 'lg heading',
  },
}

export const Subheading: Story = {
  args: {
    size: 'subheading',
    children: 'A longer subheading, used for CTA body, etc.',
  },
}

export const CustomElement: Story = {
  name: 'Custom HTML element',
  args: { size: '4xl', as: 'h1', children: 'Heading level 1' },
}
