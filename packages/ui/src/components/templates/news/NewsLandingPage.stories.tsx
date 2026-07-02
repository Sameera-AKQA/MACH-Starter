import { Meta, StoryObj } from '@storybook/react'

import { asyncServerComponentStory } from '@repo/ui/utils/async-server-component-story'

import NewsLandingPage, { NewsLandingPageProps } from './NewsLandingPage'

const meta: Meta<typeof NewsLandingPage> = {
  title: 'templates/NewsLandingPage',
  component: asyncServerComponentStory(NewsLandingPage),
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof NewsLandingPage>

const sampleCategories = [
  { id: 'cat-1', key: 'technology', title: 'Technology' },
  { id: 'cat-2', key: 'business', title: 'Business' },
  { id: 'cat-3', key: 'lifestyle', title: 'Lifestyle' },
]

const sampleArticle1 = {
  id: 'article-1',
  title: 'Breaking News: Technology Advances',
  url: '/news/technology-advances',
  publishedDate: '2024-03-15T10:00:00Z',
  author: 'John Doe',
  intro: 'A brief introduction to this exciting technology news article.',
  category: sampleCategories[0],
}

const sampleArticle2 = {
  id: 'article-2',
  title: 'Business Trends for 2024',
  url: '/news/business-trends-2024',
  publishedDate: '2024-03-14T09:00:00Z',
  author: 'Jane Smith',
  intro: 'Explore the top business trends that will shape the industry.',
  category: sampleCategories[1],
}

const sampleArticle3 = {
  id: 'article-3',
  title: 'Lifestyle Tips for Better Living',
  url: '/news/lifestyle-tips',
  publishedDate: '2024-03-13T08:00:00Z',
  author: 'Alice Johnson',
  intro: 'Discover practical lifestyle tips for your daily routine.',
  category: sampleCategories[2],
}

const defaultProps: NewsLandingPageProps = {
  id: 'news-landing-1',
  title: 'News',
  slug: '/news',
  alternates: [],
  locale: 'en',
  seo: {
    title: 'News',
    description: 'Latest news and updates',
    keywords: 'news, articles, updates',
    noIndex: false,
  },
  categories: sampleCategories,
  articles: [sampleArticle1, sampleArticle2, sampleArticle3],
  pageCount: 5,
  currentPageNumber: 1,
  totalArticleCount: 25,
}

export const Default: Story = {
  args: defaultProps,
}

export const WithCategoryFilter: Story = {
  args: {
    ...defaultProps,
    currentCategoryKey: 'technology',
  },
}

export const SingleResult: Story = {
  args: {
    ...defaultProps,
    articles: [sampleArticle1],
    totalArticleCount: 1,
    pageCount: 1,
  },
}
