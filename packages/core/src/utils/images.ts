export const isSvg = (url: string): boolean => {
  const base = url && url.split('?')[0]
  return (base && base.endsWith('.svg')) || false
}

export const formatImageSrc = (src: string, params: URLSearchParams): string => {
  const separator = params.toString().length > 0 ? (src.includes('?') ? '&' : '?') : ''
  return `${src}${separator}${params.toString()}`
}
