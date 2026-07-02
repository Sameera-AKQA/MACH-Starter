import invariant from 'tiny-invariant'

import { GetUIMessages } from '@repo/core/types'

import { getEntry } from './sdk'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

interface UIMessagesFields {
  languageName: string
  home: string
  news: string
  breadcrumbBackLink: string
  requiredValidationError: string
  patternValidationError: string
  maxLengthValidationError: string
  minLengthValidationError: string
  languageSelectorPrompt: string
  share: string
  tweet: string
  copyLink: string
  copiedToClipboard: string
  downloadLink: string
  readMore: string
  pluralDaysAgo: string
  aDayAgo: string
  today: string
  by: string
  viewAllNews: string
  result: string
  results: string
  search: string
  searchResultsFor: string
  statsDetails: string
  filterByCategory: string
  filterByType: string
  article: string
  page: string
  email: string
  loadMore: string
}

export const getUIMessages: GetUIMessages = (locales) => {
  return forLocales(locales, async (locale) => {
    const response = await getEntry<UIMessagesFields>(ContentType.uiMessages, { locale })
    invariant(response, `UI messages not found for locale: ${locale}`)

    // remove sys and contentType from response when generating results
    const { sys, contentType, components: _components, ...results } = response

    return results
  })
}
