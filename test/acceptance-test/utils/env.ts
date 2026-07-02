export const env = (key: string): string => {
  const value = process.env[key]

  if (!value || value.trim() === '') {
    throw new Error(`No environment variable found for ${key}`)
  }

  return value.trim()
}

export const envOr = (key: string, fallback: string): string => {
  const value = process.env[key]

  if (!value || value.trim() === '') {
    return fallback
  }

  return value.trim()
}
