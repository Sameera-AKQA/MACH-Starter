import '@testing-library/jest-dom'

import { SITE_ORIGIN } from '@repo/core/config/environment'
import { LOCALES } from '@repo/core/config/locales'
import { PageUrlData } from '@repo/core/types'

import { renderWithPageContext } from '@repo/ui/utils/testing'

import Seo, { SeoProps } from './Seo'

const siteName = 'Site Name'

const defaultProps: SeoProps = {
  title: 'Test SEO title',
  description: 'Test SEO description',
  keywords: 'Test SEO keywords',
  noIndex: false,
}

// See https://github.com/vercel/next.js/discussions/11060#discussioncomment-33628
jest.mock('next/head', () => {
  return {
    __esModule: true,
    default: ({ children }: { children: Array<React.ReactElement> }) => {
      return <>{children}</>
    },
  }
})

function renderSeoComponent(props?: Partial<SeoProps>, locale = 'es', slug = '/', alternates: PageUrlData[] = []) {
  return renderWithPageContext(
    {
      siteName,
      locale,
      slug,
      alternates,
      children: <Seo {...{ ...defaultProps, ...props }} />,
    },
    { container: document.head },
  )
}

describe('<Seo />', () => {
  it('sets scoped document title', () => {
    const title = 'Some custom title'

    renderSeoComponent({ title })

    expect(document.title).toBe(`${title} | ${siteName}`)
  })

  it('sets scoped document title even if hiding from search engines', () => {
    const title = 'Some custom title'

    renderSeoComponent({ title, noIndex: true })

    expect(document.title).toBe(`${title} | ${siteName}`)
  })

  it('sets fallback title', () => {
    const title = ''

    renderSeoComponent({ title })

    expect(document.title).toBe(siteName)
  })

  it('sets meta description', () => {
    const description = 'Some custom description'

    renderSeoComponent({ description })

    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', description)
  })

  it('sets meta keywords', () => {
    const keywords = 'Some custom keywords'

    renderSeoComponent({ keywords })

    expect(document.querySelector('meta[name="keywords"]')).toHaveAttribute('content', keywords)
  })

  it('sets noindex', () => {
    renderSeoComponent({ noIndex: true })

    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  })

  it('renders alternate language URLs from page context', () => {
    const slug = '/some-slug'
    const alternates = ['xx', 'yy', 'zz'].map((l) => ({ locale: l, slug: `${slug}-${l}` }))

    renderSeoComponent({}, 'en', slug, alternates)

    // Verify each language is represented
    for (const { locale, slug } of alternates) {
      const link = document.querySelector(`link[hrefLang="${locale}"]`)
      expect(link).not.toBeNull()
      expect(link).toHaveAttribute('rel', 'alternate')
      expect(link).toHaveAttribute('href', `${SITE_ORIGIN}/${locale}${slug}`)
    }
  })

  it.each(LOCALES)('renders alternate language URL for current locale [%]', (locale) => {
    const slug = '/some-slug'
    const alternates = ['xx', 'yy', 'zz'].map((l) => ({ locale: l, slug: `${slug}-${l}` }))

    renderSeoComponent({}, locale, slug, alternates)

    // Verify current locale is represented
    const link = document.querySelector(`link[hrefLang="${locale}"]`)
    expect(link).not.toBeNull()
    expect(link).toHaveAttribute('rel', 'alternate')
    expect(link).toHaveAttribute('href', `${SITE_ORIGIN}${slug}`)
  })

  it.each(LOCALES)('sets canonical url [%s]', (locale) => {
    const slug = '/some-slug'
    const alternates = ['xx', 'yy', 'zz'].map((l) => ({ locale: l, slug: `${slug}-${l}` }))

    renderSeoComponent({}, locale, slug, alternates)

    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `${SITE_ORIGIN}${slug}`)
  })

  it('renders no alternate language URL if page context has none', () => {
    const slug = '/some-slug'
    const locale = 'en'

    renderSeoComponent({}, locale, slug, [])

    // Verify current locale is represented
    const links = [...document.querySelectorAll(`link[rel="alternate"]`)]
    expect(links).toEqual([])
  })
})
