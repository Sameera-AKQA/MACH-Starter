import { Meta, StoryObj } from '@storybook/react'

import HeaderMenuOverlay from './HeaderMenuOverlay'

const meta: Meta<typeof HeaderMenuOverlay> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/HeaderMenuOverlay',
  component: HeaderMenuOverlay,
}

export default meta

type Story = StoryObj<typeof HeaderMenuOverlay>

export const Default: Story = {
  args: {
    menuHeader: 'Categories',
    onClose: () => void 0,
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
        title: 'Contact Us',
        href: '/contact-us',
      },
    ],
  },
}
