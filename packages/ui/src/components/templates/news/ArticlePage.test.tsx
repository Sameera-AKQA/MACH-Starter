import '@testing-library/jest-dom'
import { cleanup, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'

import { LinkData } from '@repo/core/types'
import { UIMessages } from '@repo/core/types/ui-messages'

import { PageContextProvider } from '@repo/ui/contexts/PageContext'

import { messageStore } from '../../../__mocks__/next-intl-messages'
import ArticlePage, { ArticlePageProps } from './ArticlePage'

jest.mock('@repo/ui/components/molecules/breadcrumbs/Breadcrumbs', () => {
  return function Breadcrumbs({ parents }: { parents: LinkData[] }): JSX.Element {
    return (
      <div>
        {parents.map((parent) => (
          <a key={parent.href} href={parent.href}>
            {parent.title}
          </a>
        ))}
      </div>
    )
  }
})

const fakeUIMessages = {
  home: 'Home',
  news: 'News',
  by: 'by',
  breadcrumbBackLink: 'Back to {page}',
  tweet: 'Tweet',
  share: 'Share',
  copyLink: 'Copy link',
  copiedToClipboard: 'Copied to clipboard',
} as UIMessages

const category = {
  id: 'cat-1',
  key: 'technology',
  title: 'Technology',
}

const defaultProps: ArticlePageProps = {
  id: 'article-1',
  title: 'Test Article Title',
  slug: '/news/test-article',
  alternates: [],
  locale: 'en',
  seo: {
    title: 'Test Article',
    description: 'Test description',
    keywords: 'test, article',
    noIndex: false,
  },
  publishedDate: '2024-03-15T10:00:00Z',
  author: 'John Doe',
  intro: 'This is the test introduction paragraph.',
  components: [],
  pageUrl: 'https://example.com/news/test-article',
  category,
}

async function renderArticlePage(props: Partial<ArticlePageProps> = {}): Promise<void> {
  messageStore.current = fakeUIMessages
  const element = await ArticlePage({ ...defaultProps, ...props })

  render(
    <NextIntlClientProvider locale="en" messages={fakeUIMessages}>
      <PageContextProvider siteName="Test Site" locale="en" slug="/">
        {element}
      </PageContextProvider>
    </NextIntlClientProvider>,
  )
}

afterEach(cleanup)

describe('<ArticlePage />', () => {
  it('renders the article title', async () => {
    await renderArticlePage()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Article Title')
  })

  it('renders the author name', async () => {
    await renderArticlePage()
    expect(screen.getByText(/by John Doe/)).toBeInTheDocument()
  })

  it('renders the introduction text', async () => {
    await renderArticlePage()
    expect(screen.getByText('This is the test introduction paragraph.')).toBeInTheDocument()
  })

  it('renders breadcrumbs with category', async () => {
    await renderArticlePage()
    const links = screen.getAllByRole('link')
    const linkTexts = links.map((link) => link.textContent)
    expect(linkTexts).toContain('Technology')
  })

  it('renders without category when not provided', async () => {
    await renderArticlePage({ category: undefined })
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Article Title')
  })

  it('renders without author when not provided', async () => {
    await renderArticlePage({ author: '' })
    expect(screen.queryByText(/by/)).not.toBeInTheDocument()
  })

  it('renders social share buttons', async () => {
    await renderArticlePage()
    expect(screen.getByText('Tweet')).toBeInTheDocument()
  })
})
