export const ARTICLES_PER_PAGE = 10

export const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

// simplified regex from https://www.unicode.org/reports/tr35/#unicode_language_id exclude variant
export const LOCALE_REGEX = /^[A-Za-z]{2,4}([_-]([A-Za-z]{2,4}|[0-9]{3}))*$/
