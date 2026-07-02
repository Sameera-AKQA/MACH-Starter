import { searchPagePath } from './routes'

/** Matches `/search` (or configured slug) with optional query string. */
export function searchPageUrlPattern(): RegExp {
  const tail = searchPagePath().replace(/\/$/, '') || '/'
  const escaped = tail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  return new RegExp(`${escaped}(\\?.*)?$`)
}
