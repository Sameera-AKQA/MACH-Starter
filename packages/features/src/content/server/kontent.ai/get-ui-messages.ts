import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'
import invariant from 'tiny-invariant'

import { GetUIMessages } from '@repo/core/types'

import { getEntry } from './sdk'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

interface UIMessagesFields extends IContentItemElements {
  languageName: Elements.TextElement
  home: Elements.TextElement
  news: Elements.TextElement
  breadcrumbBackLink: Elements.TextElement
  requiredValidationError: Elements.TextElement
  patternValidationError: Elements.TextElement
  maxLengthValidationError: Elements.TextElement
  minLengthValidationError: Elements.TextElement
  languageSelectorPrompt: Elements.TextElement
  share: Elements.TextElement
  tweet: Elements.TextElement
  copyLink: Elements.TextElement
  copiedToClipboard: Elements.TextElement
  downloadLink: Elements.TextElement
  readMore: Elements.TextElement
  pluralDaysAgo: Elements.TextElement
  aDayAgo: Elements.TextElement
  today: Elements.TextElement
  by: Elements.TextElement
  viewAllNews: Elements.TextElement
  result: Elements.TextElement
  results: Elements.TextElement
  search: Elements.TextElement
  searchResultsFor: Elements.TextElement
  statsDetails: Elements.TextElement
  filterByCategory: Elements.TextElement
  filterByType: Elements.TextElement
  article: Elements.TextElement
  page: Elements.TextElement
  email: Elements.TextElement
  loadMore: Elements.TextElement
}

export const getUIMessages: GetUIMessages = async (locales) => {
  return forLocales(locales, async (locale) => {
    const response = await getEntry<UIMessagesFields>(ContentType.uiMessages, (query) =>
      query.languageParameter(locale),
    )

    invariant(response, `UI messages not found for locale: ${locale}`)

    const {
      languageName: { value: languageName },
      home: { value: home },
      news: { value: news },
      breadcrumbBackLink: { value: breadcrumbBackLink },
      requiredValidationError: { value: requiredValidationError },
      patternValidationError: { value: patternValidationError },
      maxLengthValidationError: { value: maxLengthValidationError },
      minLengthValidationError: { value: minLengthValidationError },
      languageSelectorPrompt: { value: languageSelectorPrompt },
      share: { value: share },
      tweet: { value: tweet },
      copyLink: { value: copyLink },
      copiedToClipboard: { value: copiedToClipboard },
      downloadLink: { value: downloadLink },
      readMore: { value: readMore },
      pluralDaysAgo: { value: pluralDaysAgo },
      aDayAgo: { value: aDayAgo },
      today: { value: today },
      by: { value: by },
      viewAllNews: { value: viewAllNews },
      result: { value: result },
      results: { value: results },
      search: { value: search },
      searchResultsFor: { value: searchResultsFor },
      statsDetails: { value: statsDetails },
      filterByCategory: { value: filterByCategory },
      filterByType: { value: filterByType },
      article: { value: article },
      page: { value: page },
      email: { value: email },
      loadMore: { value: loadMore },
    } = response

    return {
      languageName,
      home,
      news,
      breadcrumbBackLink,
      requiredValidationError,
      patternValidationError,
      maxLengthValidationError,
      minLengthValidationError,
      languageSelectorPrompt,
      share,
      tweet,
      copyLink,
      copiedToClipboard,
      downloadLink,
      readMore,
      pluralDaysAgo,
      aDayAgo,
      today,
      by,
      viewAllNews,
      result,
      results,
      search,
      searchResultsFor,
      statsDetails,
      filterByCategory,
      filterByType,
      article,
      page,
      email,
      loadMore,
    }
  })
}
