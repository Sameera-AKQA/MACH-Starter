import '@testing-library/jest-dom'
import { screen } from '@testing-library/react'

import { messageStore } from '../../../__mocks__/next-intl-messages'
import { renderWithPageContext } from '@repo/ui/utils/testing'

import Breadcrumbs, { BreadcrumbsProps } from './Breadcrumbs'

const defaultProps: BreadcrumbsProps = {
  parents: [
    {
      title: 'News',
      href: '/news',
    },
    {
      title: 'Article',
      href: '/news/article',
    },
  ],
}

async function renderComponent(props: Partial<BreadcrumbsProps> = {}): Promise<void> {
  messageStore.current = {
    breadcrumbBackLink: 'Back to {page}',
  }
  const children = await Breadcrumbs({ ...defaultProps, ...props })

  renderWithPageContext({
    siteName: 'Site name',
    locale: 'en',
    children,
  })
}

describe('Breadcrumbs', () => {
  it('renders all parent pages as links', async () => {
    await renderComponent()
    const links = screen.getAllByRole('link')
    // 3 including 1 link that is display in mobile view but hidden in desktop
    expect(links.length).toBe(3)
  })

  it('renders localized mobile back link label', async () => {
    await renderComponent()
    expect(screen.getByRole('link', { name: 'Back to Article' })).toBeInTheDocument()
  })
})
