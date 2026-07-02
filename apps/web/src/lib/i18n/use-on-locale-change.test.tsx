import '@testing-library/jest-dom'
import { act, renderHook } from '@testing-library/react'
import { ReactNode } from 'react'

import { PageContextProvider } from '@repo/ui/contexts/PageContext'

import { useOnLocaleChange } from './use-on-locale-change'

const mockReplace = jest.fn()
const mockUsePathname = jest.fn<string, []>()
jest.mock('@app/lib/i18n/routing', () => ({
  usePathname: () => mockUsePathname(),
  useRouter: () => ({ replace: mockReplace }),
}))

interface RenderHookOptions {
  alternates?: { locale: string; slug: string }[]
  slug?: string
  pathname?: string
}

function renderUseOnLocaleChange({
  alternates = [],
  slug = '/',
  pathname = '/current-path',
}: RenderHookOptions = {}): ReturnType<typeof useOnLocaleChange> {
  mockUsePathname.mockReturnValue(pathname)

  const wrapper = ({ children }: { children: ReactNode }): JSX.Element => (
    <PageContextProvider siteName="Test Site" locale="en" slug={slug} alternates={alternates}>
      {children}
    </PageContextProvider>
  )

  const { result } = renderHook(() => useOnLocaleChange(), { wrapper })

  return result.current
}

describe('useOnLocaleChange', () => {
  beforeEach(() => {
    mockReplace.mockReset()
    mockUsePathname.mockReset()
  })

  it('navigates to the alternate slug when one exists for the target locale', () => {
    const onLocaleChange = renderUseOnLocaleChange({
      alternates: [
        { locale: 'en', slug: '/about' },
        { locale: 'es', slug: '/acerca-de' },
      ],
      slug: '/about',
      pathname: '/about',
    })

    act(() => {
      onLocaleChange('es')
    })

    expect(mockReplace).toHaveBeenCalledWith('/acerca-de', { locale: 'es' })
  })

  it('falls back to the current pathname when no alternate exists', () => {
    const onLocaleChange = renderUseOnLocaleChange({
      alternates: [{ locale: 'en', slug: '/about' }],
      slug: '/about',
      pathname: '/current-path',
    })

    act(() => {
      onLocaleChange('es')
    })

    expect(mockReplace).toHaveBeenCalledWith('/current-path', { locale: 'es' })
  })

  it('falls back to the page slug when no alternate exists and pathname is empty', () => {
    const onLocaleChange = renderUseOnLocaleChange({
      alternates: [{ locale: 'en', slug: '/about' }],
      slug: '/fallback-slug',
      pathname: '',
    })

    act(() => {
      onLocaleChange('es')
    })

    expect(mockReplace).toHaveBeenCalledWith('/fallback-slug', { locale: 'es' })
  })
})
