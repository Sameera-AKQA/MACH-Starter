import '@testing-library/jest-dom'
import { screen } from '@testing-library/react'

import { LOCALES } from '@repo/core/config/locales'

import { renderWithPageContext } from '@repo/ui/utils/testing'

import Link, { LinkProps } from './Link'

const defaultProps: LinkProps = {
  href: '/',
  children: 'Test link',
}

function renderLink(props: Partial<LinkProps>, locale?: string, slug = '/') {
  return renderWithPageContext({
    siteName: 'Site name',
    locale,
    slug,
    children: <Link {...{ ...defaultProps, ...props, locale }} />,
  })
}

describe('<Link />', () => {
  it('renders external url unchanged', () => {
    const href = 'https://example.com'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', href)
  })

  it('renders external url with blank target', () => {
    const href = 'https://www.akqa.com/studios/'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('renders external url with rel=noopener', () => {
    const href = 'https://www.akqa.com/studios/'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('rel', 'noopener')
  })

  it('supports email links with mailto: prefix', () => {
    const href = 'mailto:test@example.com'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', href)
  })

  it('supports email links without mailto: prefix', () => {
    const href = 'test@example.com'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', 'mailto:' + href)
  })

  it('renders hash url with path prepended', () => {
    const href = '#foo'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', `${href}`)
  })

  it('renders hash url without target', () => {
    const href = '#test'

    renderLink({ href })
    const link = screen.getByRole('link')

    expect(link).toBeInTheDocument()
    expect(link).not.toHaveAttribute('target')
  })

  // Note: these examples are a little weird because links for the default locale
  // are rendered with a locale prefix when running in test mode. They also depend
  // on setting `process.env.__NEXT_I18N_SUPPORT = true` in jest.setup.js.
  it.each(
    [
      ['/', 'en', 'en'],
      ['/some/nested/path', 'es', 'es'],
      ['/some/other/path', 'en', 'en'],
    ].filter(([, , expectedLocale]) => LOCALES.includes(expectedLocale)),
  )(
    'renders internal urls with a locale prefix [%s (%s) -> %s]',
    (href: string, documentLocale: string, expectedLocale: string) => {
      renderLink({ href }, documentLocale)
      const link = screen.getByRole('link')

      expect(link).toBeInTheDocument()
      expect(link.getAttribute('href')).toMatch(new RegExp(`^\\/${expectedLocale}(\\/|$)`))
    },
  )
})
