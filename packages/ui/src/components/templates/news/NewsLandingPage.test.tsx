import '@testing-library/jest-dom'
import { cleanup, render, screen } from '@testing-library/react'

import { LinkData } from '@repo/core/types'
import { UIMessages } from '@repo/core/types/ui-messages'

import { PageContextProvider } from '@repo/ui/contexts/PageContext'

import { messageStore } from '../../../__mocks__/next-intl-messages'
import NewsLandingPage, { NewsLandingPageProps } from './NewsLandingPage'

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
  results: 'results',
  result: 'result',
  filterByCategory: 'Filter by category',
  by: 'by',
  readMore: 'Read more',
  breadcrumbBackLink: 'Back to {page}',
  news: 'News',
} as UIMessages

const sampleCategories = [
  { id: 'cat-1', key: 'technology', title: 'Technology' },
  { id: 'cat-2', key: 'business', title: 'Business' },
]

const sampleArticles = [
  {
    id: 'article-1',
    title: 'Test Article 1',
    url: '/news/test-article-1',
    publishedDate: '2024-03-15T10:00:00Z',
    author: 'John Doe',
    intro: 'Introduction for article 1.',
    category: sampleCategories[0],
  },
  {
    id: 'article-2',
    title: 'Test Article 2',
    url: '/news/test-article-2',
    publishedDate: '2024-03-14T09:00:00Z',
    author: 'Jane Smith',
    intro: 'Introduction for article 2.',
    category: sampleCategories[1],
  },
]

const defaultProps: NewsLandingPageProps = {
  id: 'news-landing-1',
  title: 'News',
  slug: '/news',
  alternates: [],
  locale: 'en',
  seo: {
    title: 'News',
    description: 'Latest news',
    keywords: 'news, articles',
    noIndex: false,
  },
  categories: sampleCategories,
  articles: sampleArticles,
  pageCount: 3,
  currentPageNumber: 1,
  totalArticleCount: 15,
}

async function renderNewsLandingPage(props: Partial<NewsLandingPageProps> = {}): Promise<void> {
  messageStore.current = fakeUIMessages
  const element = await NewsLandingPage({ ...defaultProps, ...props })

  render(
    <PageContextProvider siteName="Test Site" locale="en" slug="/">
      {element}
    </PageContextProvider>,
  )
}

afterEach(cleanup)

describe('<NewsLandingPage />', () => {
  it('renders the page title', async () => {
    await renderNewsLandingPage()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('News')
  })

  it('renders the result count', async () => {
    await renderNewsLandingPage()
    expect(screen.getByText('15 results')).toBeInTheDocument()
  })

  it('renders singular result text for single article', async () => {
    await renderNewsLandingPage({
      totalArticleCount: 1,
      articles: [sampleArticles[0]],
    })
    expect(screen.getByText('1 result')).toBeInTheDocument()
  })

  it('renders all article titles', async () => {
    await renderNewsLandingPage()
    expect(screen.getByText('Test Article 1')).toBeInTheDocument()
    expect(screen.getByText('Test Article 2')).toBeInTheDocument()
  })

  it('renders category filter section', async () => {
    await renderNewsLandingPage()
    expect(screen.getByText('Filter by category')).toBeInTheDocument()
  })

  it('renders category links', async () => {
    await renderNewsLandingPage()
    const links = screen.getAllByRole('link')
    const linkTexts = links.map((link) => link.textContent)
    expect(linkTexts).toContain('Technology')
    expect(linkTexts).toContain('Business')
  })

  it('renders read more links for each article', async () => {
    await renderNewsLandingPage()
    const readMoreLinks = screen.getAllByText('Read more')
    expect(readMoreLinks.length).toBe(2)
  })

  it('renders author names', async () => {
    await renderNewsLandingPage()
    expect(screen.getByText(/by John Doe/)).toBeInTheDocument()
    expect(screen.getByText(/by Jane Smith/)).toBeInTheDocument()
  })
})
