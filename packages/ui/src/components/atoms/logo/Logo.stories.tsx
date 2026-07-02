import { Meta, StoryObj } from '@storybook/react'

import Logo from './Logo'

const meta: Meta<typeof Logo> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/Logo',
  component: Logo,
}

export default meta

type Story = StoryObj<typeof Logo>

export const Default: Story = {
  args: {
    url: 'https://cdn.worldvectorlogo.com/logos/lorem-lorem.svg',
    alt: 'AKQA Content Starter',
    contentType: 'image/svg+xml',
  },
}
