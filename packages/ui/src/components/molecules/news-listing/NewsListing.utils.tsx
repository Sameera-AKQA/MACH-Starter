import { calculateDaysDiff } from '@repo/core/utils/date'
import { UiMessageFormatter } from '@repo/core/utils/ui-messages'

function getRelativeDateMessageKey(daysDiff: number): 'pluralDaysAgo' | 'aDayAgo' | 'today' {
  if (daysDiff > 1) {
    return 'pluralDaysAgo'
  }

  if (daysDiff === 0) {
    return 'today'
  }

  return 'aDayAgo'
}

export function formatRelativeDateLabel(format: UiMessageFormatter, publishedDate: string): string {
  const daysDiff = calculateDaysDiff(new Date(publishedDate))
  const key = getRelativeDateMessageKey(daysDiff)

  return format(key, { daysDiff })
}
