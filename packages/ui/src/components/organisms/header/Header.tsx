'use client'

import clsx from 'clsx'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { SEARCH_PAGE_SLUG } from '@repo/core/config/slugs'
import { HeaderData } from '@repo/core/types'

import SearchButton from '@repo/ui/components/atoms/button/SearchButton'
import BurgerButton from '@repo/ui/components/atoms/icons/burger-button/BurgerButton'
import Link from '@repo/ui/components/atoms/link/Link'
import Logo from '@repo/ui/components/atoms/logo/Logo'
import HeaderMenuOverlay from '@repo/ui/components/molecules/header-menu-overlay/HeaderMenuOverlay'
import HeaderNavigation from '@repo/ui/components/molecules/header-navigation/HeaderNavigation'
import LanguageSelector, {
  LanguageOption,
  LocaleChangeHandler,
} from '@repo/ui/components/molecules/language-selector/LanguageSelector'
import { SearchBox, SearchWrapper } from '@repo/ui/components/organisms/search/Search'

type HeaderProps = HeaderData & {
  languageOptions: LanguageOption[]
  showLocaleSelector?: boolean
  onLocaleChange?: LocaleChangeHandler
}

const Header = ({
  siteName,
  logo,
  menu,
  languageOptions,
  showLocaleSelector = true,
  onLocaleChange,
}: HeaderProps): JSX.Element => {
  const pathname = usePathname()
  const [menuOverlayOpen, setMenuOverlayOpen] = useState(false)
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false)
  const isSearchPage = pathname?.includes(SEARCH_PAGE_SLUG)

  const toggleMenuOverlay = () => {
    setMenuOverlayOpen((previous) => !previous)
  }

  useEffect(() => {
    if (menuOverlayOpen) {
      document.body.classList.add('overflow-hidden')
      return () => {
        document.body.classList.remove('overflow-hidden')
      }
    } else {
      document.body.classList.remove('overflow-hidden')
    }
  }, [menuOverlayOpen])

  useEffect(() => {
    // close searchbar and menu on navigate to other page
    setIsSearchBarOpen(false)
    setMenuOverlayOpen(false)
  }, [pathname])

  return (
    <header className="relative">
      {menuOverlayOpen ? (
        <div className="lg:hidden">
          <HeaderMenuOverlay
            menuHeader={menu.title}
            menuHeaderPreviewDetails={menu.previewDetails}
            menuItems={menu.items}
            onClose={toggleMenuOverlay}
            showLocaleSelector={showLocaleSelector}
            languageOptions={languageOptions}
            onLocaleChange={onLocaleChange}
          />
        </div>
      ) : null}

      <nav>
        <div className="flex w-full items-center justify-between py-4 lg:py-6">
          <div className="h-5 w-5 lg:hidden">
            <BurgerButton onClick={toggleMenuOverlay} />
          </div>
          <div className="flex-shrink-0">
            <Link href="/">
              <Logo {...{ ...logo, alt: siteName }} />
            </Link>
          </div>
          <div className="hidden h-fit lg:block">
            <HeaderNavigation menuItems={menu.items} />
          </div>
          <div className="items-center justify-end space-x-6 lg:flex">
            {!isSearchPage && (
              <SearchButton
                isSearchBarOpen={isSearchBarOpen}
                onClick={() => setIsSearchBarOpen(!isSearchBarOpen)}
                className={clsx(showLocaleSelector && 'border-grey-200 pr-3.5 lg:border-r')}
              />
            )}
            {showLocaleSelector ? (
              <LanguageSelector
                alignEnd={true}
                languageOptions={languageOptions}
                onLocaleChange={onLocaleChange}
                className="hidden lg:block"
              />
            ) : null}
          </div>
        </div>
      </nav>
      {!isSearchPage && (
        <div
          className={clsx(
            'bg-grey-100 absolute z-[9] w-full overflow-hidden transition-all duration-300 ease-in-out',
            !isSearchBarOpen && 'h-0 min-h-0',
            isSearchBarOpen && 'h-[68px]',
          )}
        >
          <SearchWrapper isEmptySearchDisabled={true}>
            <SearchBox className="w-full py-3 px-4" />
          </SearchWrapper>
        </div>
      )}
    </header>
  )
}

export default Header
