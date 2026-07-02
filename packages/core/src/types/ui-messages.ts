import type { LocalizedGetter } from './base'
import type { Localized } from './utility'

export interface UIMessages extends Record<string, string> {
  /** English, Español, etc */
  languageName: string
  /** breadcrumbs links */
  home: string
  news: string
  /** Back to {page} */
  breadcrumbBackLink: string
  /** Form Field */
  email: string
  /** Form Field validation messages */
  requiredValidationError: string
  patternValidationError: string
  maxLengthValidationError: string
  minLengthValidationError: string
  /** Change language */
  languageSelectorPrompt: string
  /** Share in social platforms */
  share: string
  tweet: string
  copyLink: string
  copiedToClipboard: string
  /** Download */
  downloadLink: string
  /** Read more link */
  readMore: string
  /** display time difference */
  pluralDaysAgo: string
  aDayAgo: string
  today: string
  by: string
  /** news listing */
  viewAllNews: string
  /** search results */
  result: string
  results: string
  search: string
  searchResultsFor: string
  statsDetails: string
  filterByCategory: string
  filterByType: string
  article: string
  page: string
  loadMore: string
}

export type LocalizedUIMessages = Localized<UIMessages>

export type GetUIMessages = LocalizedGetter<UIMessages>
