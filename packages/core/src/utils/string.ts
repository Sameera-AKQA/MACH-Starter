export function base64Encode(source: string): string {
  if (typeof window !== 'undefined') {
    return window.btoa(source)
  } else {
    return Buffer.from(source).toString('base64')
  }
}
