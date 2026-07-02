import { Meta, StoryObj } from '@storybook/react'

import { NewsListingProps } from '@repo/core/types'

import { asyncServerComponentStory } from '@repo/ui/utils/async-server-component-story'

import NewsListing from './NewsListing'

const meta: Meta<typeof NewsListing> = {
  title: 'molecules/NewsListing',
  component: asyncServerComponentStory(NewsListing),
}

export default meta

type Story = StoryObj<typeof NewsListing>

export const Default: Story = {
  args: {
    heading: 'Our latest news',
    description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
    latestArticles: [
      {
        id: 'string',
        title: 'Title',
        url: '/news/2022/08/sample',
        publishedDate: '2022-08-04',
        author: 'string',
        intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        id: 'string2',
        title: 'Title 2',
        url: '/news/2022/08/sample2',
        publishedDate: '2022-08-01',
        author: 'string',
        intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        id: 'string3',
        title: 'Title 3',
        url: '/news/2022/06/sample3',
        publishedDate: '2022-06-04',
        author: 'string',
        intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        id: 'string4',
        title: 'Title4',
        url: '/news/2021/08/sample4',
        publishedDate: '2021-08-04',
        author: 'string',
        intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
    ],
  } satisfies NewsListingProps,
}
