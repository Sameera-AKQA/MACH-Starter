export const messageStore: { current: Record<string, string> } = { current: {} }
export const localeStore: { current: string } = { current: 'en' }

export function formatMessage(key: string, values?: Record<string, string | number>): string {
  let result = messageStore.current[key] ?? key

  if (values) {
    for (const [name, value] of Object.entries(values)) {
      result = result.replace(`{${name}}`, String(value))
    }
  }

  return result
}
