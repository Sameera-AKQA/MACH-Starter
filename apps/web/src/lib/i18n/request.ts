import { getRequestConfig } from 'next-intl/server'

import { DEFAULT_LOCALE } from '@repo/core/config/locales'
import { LocalizedUIMessages } from '@repo/core/types'

import uiMessagesJson from '@app/lib/__generated__/ui-messages.json'

import { routing } from './routing'

const localizedUIMessages = uiMessagesJson as LocalizedUIMessages

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !routing.locales.includes(locale)) {
    locale = routing.defaultLocale
  }

  const messages = localizedUIMessages[locale] ?? localizedUIMessages[DEFAULT_LOCALE]

  return {
    locale,
    messages,
    timeZone: 'Australia/Sydney',
  }
})
