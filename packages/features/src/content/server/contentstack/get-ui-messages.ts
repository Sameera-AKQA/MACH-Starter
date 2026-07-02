import invariant from 'tiny-invariant'

import { GetUIMessages } from '@repo/core/types'
import camelize from '@repo/core/utils/camelize'

import { getEntry } from './sdk'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

interface UIMessagesFields {
  uid: string
  language_name: string
  breadcrumb_back_link: string
  home: string
  news: string
  required_validation_error: string
  pattern_validation_error: string
  max_length_validation_error: string
  min_length_validation_error: string
  language_selector_prompt: string
  share: string
  tweet: string
  copy_link: string
  download_link: string
  read_more: string
  plural_days_ago: string
  a_day_ago: string
  today: string
  by: string
  view_all_news: string
  copied_to_clipboard: string
  result: string
  results: string
  search: string
  search_results_for: string
  stats_details: string
  filter_by_category: string
  filter_by_type: string
  article: string
  page: string
  load_more: string
  email: string
}

export const getUIMessages: GetUIMessages = (locales) => {
  return forLocales(locales, async (locale) => {
    const response = camelize(
      await getEntry<UIMessagesFields>(ContentType.uiMessages, (q) =>
        q
          .language(locale)
          .only([
            'language_name',
            'breadcrumb_back_link',
            'home',
            'news',
            'required_validation_error',
            'pattern_validation_error',
            'max_length_validation_error',
            'min_length_validation_error',
            'language_selector_prompt',
            'share',
            'tweet',
            'copy_link',
            'download_link',
            'read_more',
            'plural_days_ago',
            'a_day_ago',
            'today',
            'by',
            'view_all_news',
            'copied_to_clipboard',
            'result',
            'results',
            'search',
            'search_results_for',
            'stats_details',
            'filter_by_category',
            'filter_by_type',
            'article',
            'page',
            'email',
            'load_more',
          ]),
      ),
    )
    invariant(response, `UI messages not found for locale: ${locale}`)

    const { uid, ...uiMessages } = response

    return uiMessages
  })
}
