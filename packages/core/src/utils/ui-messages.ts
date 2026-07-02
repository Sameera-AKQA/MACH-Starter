import { UIMessages } from '@repo/core/types'

export type UiMessageFormatterVariables = Record<string, string | number>

/**
 * Formats a CMS UI message by key (ICU MessageFormat).
 * Implementations typically use next-intl `getTranslations` / `createTranslator`.
 */
export type UiMessageFormatter = (key: keyof UIMessages, variables?: UiMessageFormatterVariables) => string
