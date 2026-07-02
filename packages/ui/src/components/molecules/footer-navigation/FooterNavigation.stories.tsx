import { Meta, StoryObj } from '@storybook/react'

import FooterNavigation from './FooterNavigation'

const meta: Meta<typeof FooterNavigation> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/FooterNavigation',
  component: FooterNavigation,
}

export default meta

type Story = StoryObj<typeof FooterNavigation>

export const Default: Story = {
  args: {
    menu: [
      {
        title: 'WHO WE ARE',
        items: [
          { href: 'https://google.com', title: 'About' },
          { href: 'https://google.com', title: 'Meet the Board' },
          { href: 'https://google.com', title: 'Our Partners' },
          { href: 'https://google.com', title: 'Beneficiaries' },
        ],
      },
      {
        title: 'WHAT WE DO',
        items: [
          { href: 'https://google.com', title: 'Programs' },
          { href: 'https://google.com', title: 'Knowledge Center' },
          { href: 'https://google.com', title: 'Our Partners' },
          { href: 'https://google.com', title: 'Affiliates' },
        ],
      },
      {
        title: 'OUR STORIES',
        items: [
          { href: 'https://google.com', title: 'News' },
          { href: 'https://google.com', title: 'Our Programs' },
          { href: 'https://google.com', title: 'Communities' },
        ],
      },
      {
        title: 'OUR PARTNERS',
        items: [
          { href: 'https://google.com', title: 'Our Process' },
          { href: 'https://google.com', title: 'Certifications' },
          { href: 'https://google.com', title: 'Benefactors' },
        ],
      },
    ],
  },
}
