import { Meta, StoryObj } from '@storybook/react'

import Image from './Image'

const meta: Meta<typeof Image> = {
  title: 'atoms/Image',
  component: Image,
}

export default meta

type Story = StoryObj<typeof Image>

export const Default: Story = {
  args: {
    url: 'https://picsum.photos/1230/691',
    alt: 'Dessert',
    className: 'w-1/2 h-96',
    width: 1230,
    height: 691,
  },
}
