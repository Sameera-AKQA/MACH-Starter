import { Meta, StoryObj } from '@storybook/react'

import Header from './Header'

const meta: Meta<typeof Header> = {
  title: 'organisms/Header',
  component: Header,
}

export default meta

type Story = StoryObj<typeof Header>

export const Default: Story = {
  args: {
    siteName: 'AKQA Content Starter',
    logo: {
      url: 'https://cdn.worldvectorlogo.com/logos/lorem-lorem.svg',
      alt: 'Lorem ipsum',
      contentType: 'image/svg+xml',
    },
    menu: {
      title: 'Categories',
      items: [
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
  },
}
