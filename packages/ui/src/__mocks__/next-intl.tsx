import { ReactNode } from 'react'

import { formatMessage, localeStore, messageStore } from './next-intl-messages'

export function NextIntlClientProvider({
  children,
  messages: providerMessages,
  locale: providerLocale = 'en',
}: {
  children: ReactNode
  messages?: Record<string, string>
  locale?: string
}): JSX.Element {
  messageStore.current = providerMessages ?? {}
  localeStore.current = providerLocale

  return <>{children}</>
}

export function useTranslations(): (key: string, values?: Record<string, string | number>) => string {
  return formatMessage
}

export function useLocale(): string {
  return 'en'
}

export function createTranslator({
  messages: translatorMessages,
}: {
  locale: string
  messages: Record<string, string>
}): {
  rich: (key: string, parts: Record<string, () => ReactNode>) => ReactNode
} {
  return {
    rich: (key: string, parts: Record<string, () => ReactNode>) => {
      const template = translatorMessages[key] ?? key
      const match = template.match(/\{(\w+)\}/)
      const partName = match?.[1]

      if (partName && parts[partName]) {
        return (
          <>
            {template.split(`{${partName}}`)[0]}
            {parts[partName]()}
            {template.split(`{${partName}}`)[1]}
          </>
        )
      }

      return <>{template}</>
    },
  }
}
