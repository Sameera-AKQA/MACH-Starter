import { Meta, StoryObj } from '@storybook/react'

import { asyncServerComponentStory } from '@repo/ui/utils/async-server-component-story'

import Breadcrumbs from './Breadcrumbs'

const meta: Meta<typeof Breadcrumbs> = {
  title: 'molecules/Breadcrumbs',
  component: asyncServerComponentStory(Breadcrumbs),
}

export default meta

type Story = StoryObj<typeof Breadcrumbs>

export const Default: Story = {
  args: {
    parents: [
      {
        title: 'News',
        href: '/news',
      },
      {
        title: 'USA Article',
        href: '/news/article',
      },
    ],
  },
}
