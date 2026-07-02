import { MenuItem } from '@repo/core/types'

import CloseButton from '@repo/ui/components/atoms/icons/close-button/CloseButton'
import Link from '@repo/ui/components/atoms/link/Link'
import LanguageSelector, {
  LanguageOption,
  LocaleChangeHandler,
} from '@repo/ui/components/molecules/language-selector/LanguageSelector'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export interface HeaderMenuOverlayProps {
  /** Heading of overlay*/
  menuHeader?: string
  menuHeaderPreviewDetails?: MenuItem['previewDetails']
  /** Collection of Navigation Menu Items*/
  menuItems: MenuItem[]
  /** on close handler*/
  onClose: () => void
  /** Whether to show the locale handler or not */
  showLocaleSelector?: boolean
  /** Locale labels for all supported locales */
  languageOptions?: LanguageOption[]
  /** locale change handler*/
  onLocaleChange?: LocaleChangeHandler
}

const HeaderMenuOverlay = ({
  menuHeader,
  menuHeaderPreviewDetails,
  menuItems,
  onClose,
  showLocaleSelector,
  languageOptions = [],
  onLocaleChange,
}: HeaderMenuOverlayProps): JSX.Element => {
  return (
    <>
      <div className="bg-grey-600 fixed inset-0 z-50 bg-opacity-30">
        <div className="max-h-screen overflow-auto bg-white">
          <div className="flex w-screen flex-col items-start">
            <div className="flex w-full items-start space-x-8 bg-white pt-6 pr-6 pb-12 pl-8">
              <ul className="flex w-full flex-col items-start space-y-8 overflow-hidden">
                {menuHeader && (
                  <li
                    className="text-grey-900 text-base font-bold"
                    {...getPreviewEditTags(menuHeaderPreviewDetails, 'title')}
                  >
                    {menuHeader}
                  </li>
                )}
                {menuItems.map((item, index) => {
                  const { title, href, previewDetails: itemPreviewDetails } = item
                  return (
                    <li key={`${title}-${index}`}>
                      <div className="flex flex-col items-start space-y-0.5">
                        <Link intent="navigation" href={href} {...getPreviewEditTags(itemPreviewDetails, 'title')}>
                          <span className="text-grey-900 text-base font-medium">{title}</span>
                        </Link>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <CloseButton onClick={onClose} />
            </div>
            {showLocaleSelector && languageOptions.length > 0 && (
              <LanguageSelector alignEnd={true} languageOptions={languageOptions} onLocaleChange={onLocaleChange} />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default HeaderMenuOverlay
