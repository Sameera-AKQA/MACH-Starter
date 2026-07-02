import { Meta, StoryObj } from '@storybook/react'

import Link from './Link'

const meta: Meta<typeof Link> = {
  title: 'atoms/Link',
  component: Link,
}

export default meta

type Story = StoryObj<typeof Link>

export const Default: Story = {
  args: {
    href: 'https://www.google.com',
    children: 'Default link intent',
  },
}

export const CTA: Story = {
  name: 'CTA intent',

  args: {
    intent: 'cta',
    href: 'https://www.google.com',
    children: 'CTA link intent',
  },
}

export const DownloadCTA: Story = {
  name: 'Download CTA intent',

  args: {
    intent: 'ctaDownload',
    href: 'https://www.google.com',
    children: 'Download',
  },
}

export const Internal: Story = {
  name: 'With internal href',

  args: {
    href: '/some-internal-url',
    children: 'Internal link',
  },
}

export const External: Story = {
  name: 'With external href',

  args: {
    href: 'https://www.google.com',
    children: 'External link',
  },
}

export const Breadcrumbs: Story = {
  name: 'Breadcrumbs link',

  args: {
    intent: 'breadcrumbs',
    href: '/news/how-to-become-a-hero',
    children: 'Breadcrumbs link',
  },
}

export const Badge: Story = {
  name: 'Badge intent',

  args: {
    intent: 'badgeLink',
    href: '/some-internal-url',
    children: 'Badge Link',
  },
}

export const SocialShareLink: Story = {
  name: 'Social Share Link intent',

  args: {
    intent: 'socialShareLink',
    href: 'https://www.google.com',
    children: 'Social Share Link intent',
  },
}

export const SocialLink: Story = {
  name: 'Social Link intent',

  args: {
    intent: 'socialLink',
    href: 'https://www.google.com',
    children: 'Social Link intent',
  },
}
