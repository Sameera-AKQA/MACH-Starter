/** Formats a byte count for display (e.g. "2.1MB"). */
export function formatFileSize(bytes: number, locale: string): string {
  if (bytes <= 0) {
    return '0B'
  }

  const base = 1024
  const decimals = bytes <= base * base ? 0 : 1
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(base)), units.length - 1)
  const size = parseFloat((bytes / Math.pow(base, exponent)).toFixed(decimals))
  const formatter = new Intl.NumberFormat(locale, {
    style: 'decimal',
    maximumFractionDigits: decimals,
  })

  return formatter.format(size) + units[exponent]
}
