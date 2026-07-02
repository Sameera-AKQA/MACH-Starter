'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'

import Dropdown from '@repo/ui/components/atoms/dropdown/Dropdown'
import { DropdownOption } from '@repo/ui/components/atoms/dropdown/Dropdown.types'
import DropdownMobile from '@repo/ui/components/atoms/dropdown/DropdownMobile'
import { useLocale } from '@repo/ui/hooks/locales'

export interface LocaleChangeHandler {
  (locale: string): void
}

export interface LanguageOption {
  key: string
  value: string
}

export interface LanguageSelectorProps {
  /** Whether dropdown expands from right */
  alignEnd: boolean
  /** Locale labels for all supported locales */
  languageOptions: LanguageOption[]
  /** Callback when locale is changed */
  onLocaleChange?: LocaleChangeHandler
  className?: string
}

const LanguageSelector = ({
  alignEnd,
  languageOptions,
  onLocaleChange,
  className,
}: LanguageSelectorProps): JSX.Element => {
  const locale = useLocale()
  const formatMessage = useTranslations()

  const defaultSelectedOption = languageOptions.find((o) => o.key === locale) ?? languageOptions[0]

  const handleLocaleChange = (option: DropdownOption): void => {
    onLocaleChange?.(option.key)
  }

  return (
    <div className={clsx('w-full', className)}>
      <div className="hidden lg:block">
        <Dropdown
          alignEnd={alignEnd}
          options={languageOptions}
          defaultSelectedOption={defaultSelectedOption}
          onChange={handleLocaleChange}
        />
      </div>
      <div className="w-full lg:hidden">
        <div className="bg-grey-50 flex items-baseline justify-between space-x-5 py-4 px-8">
          <p className="text-grey-900 overflow-hidden text-ellipsis text-base font-bold">
            {formatMessage('languageSelectorPrompt')}
          </p>
          <DropdownMobile
            options={languageOptions}
            defaultSelectedOption={defaultSelectedOption}
            onChange={handleLocaleChange}
          />
        </div>
      </div>
    </div>
  )
}

export default LanguageSelector
