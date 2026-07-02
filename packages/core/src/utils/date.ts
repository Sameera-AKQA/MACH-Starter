import { DATE_OPTIONS } from '@repo/core/constants/general'

export function formatPublishedDate(
  publishedDate: string,
  locale: string,
  options: Intl.DateTimeFormatOptions = DATE_OPTIONS,
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(publishedDate))
}

export const calculateDaysDiff = (startDate: Date, endDate: Date = new Date()): number => {
  const daysDiff = endDate.getTime() - startDate.getTime()
  return Math.round(daysDiff / (1000 * 3600 * 24))
}
