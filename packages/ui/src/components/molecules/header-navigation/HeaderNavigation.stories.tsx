import { Meta, StoryObj } from '@storybook/react'

import HeaderNavigation from './HeaderNavigation'

const meta: Meta<typeof HeaderNavigation> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/HeaderNavigation',
  component: HeaderNavigation,
}

export default meta

type Story = StoryObj<typeof HeaderNavigation>

export const Default: Story = {
  args: {
    menuItems: [
      {
        title: 'Programs',
        href: '/programs',
      },
      {
        title: 'News',
        href: '/news',
      },
      {
        title: 'About Us',
        href: '/about-us',
      },
      {
        title: 'Connect With Us',
        href: '/contact-us',
      },
    ],
  },
}
