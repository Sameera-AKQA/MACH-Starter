import { formatMessage, localeStore, messageStore } from './next-intl-messages'

export function getTranslations(): Promise<(key: string, values?: Record<string, string | number>) => string> {
  return Promise.resolve((key: string, values?: Record<string, string | number>): string => formatMessage(key, values))
}

export function setRequestLocale(locale: string): void {
  localeStore.current = locale
}

export function getLocale(): Promise<string> {
  return Promise.resolve(localeStore.current)
}

export function getMessages(): Promise<Record<string, string>> {
  return Promise.resolve(messageStore.current)
}
