import screens from '@repo/ui/screens.json'

export type ScreenSize = keyof typeof screens

type MediaQueryHash = Record<ScreenSize, string>

/**
 * `min-width` media queries for screen sizes coming from `/screens.json`:
 * - `sm`: 640px
 * - `md`: 768px
 * - `lg`: 1024px
 * - `xl`: 1280px
 * - `2xl`: 1536px
 */
export const minWidth = Object.keys(screens).reduce((acc, key) => {
  const size = key as ScreenSize
  return {
    ...acc,
    [size]: `(min-width: ${screens[size]})`,
  }
}, {} as MediaQueryHash)

/**
 * `max-width` media queries for screen sizes coming from `/screens.json`:
 * - `sm`: 640px
 * - `md`: 768px
 * - `lg`: 1024px
 * - `xl`: 1280px
 * - `2xl`: 1536px
 */
export const maxWidth = Object.keys(screens).reduce((acc, key) => {
  const size = key as ScreenSize
  return {
    ...acc,
    [size]: `(max-width: ${screens[size]})`,
  }
}, {} as MediaQueryHash)
