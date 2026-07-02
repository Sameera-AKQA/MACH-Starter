import { Meta, StoryObj } from '@storybook/react'

import { asyncServerComponentStory } from '@repo/ui/utils/async-server-component-story'

import ArticlePage, { ArticlePageProps } from './ArticlePage'

const category = {
  id: 'cat-1',
  key: 'technology',
  title: 'Technology',
}

const meta: Meta<typeof ArticlePage> = {
  title: 'templates/ArticlePage',
  component: asyncServerComponentStory(ArticlePage),
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof ArticlePage>

const defaultProps: ArticlePageProps = {
  id: 'article-1',
  title: 'Sample Article Title',
  slug: '/news/sample-article',
  alternates: [],
  locale: 'en',
  seo: {
    title: 'Sample Article',
    description: 'This is a sample article description',
    keywords: 'article, news, technology',
    noIndex: false,
  },
  publishedDate: '2024-03-15T10:00:00Z',
  author: 'John Doe',
  intro:
    'This is the introduction paragraph for the article. It provides a brief overview of what the article is about and draws the reader in.',
  components: [],
  pageUrl: 'https://example.com/news/sample-article',
  category,
}

export const Default: Story = {
  args: defaultProps,
}

export const WithoutCategory: Story = {
  args: {
    ...defaultProps,
    category: undefined,
  },
}

export const WithoutAuthor: Story = {
  args: {
    ...defaultProps,
    author: '',
  },
}

export const WithRelatedContent: Story = {
  args: {
    ...defaultProps,
    relatedContent: {
      title: 'Related Articles',
      items: [
        {
          title: 'Related Article 1',
          body: 'A brief description of the related article.',
          image: {
            url: 'https://picsum.photos/id/1025/400/300',
            alt: 'Related article 1',
            contentType: 'image/jpeg',
          },
          link: {
            href: '/news/related-1',
            title: 'Read more',
          },
        },
        {
          title: 'Related Article 2',
          body: 'Another brief description of a related article.',
          image: {
            url: 'https://picsum.photos/id/1074/400/300',
            alt: 'Related article 2',
            contentType: 'image/jpeg',
          },
          link: {
            href: '/news/related-2',
            title: 'Read more',
          },
        },
      ],
    },
  },
}
