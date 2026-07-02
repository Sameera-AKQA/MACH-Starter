/**
 * Strips undefined values from object graph
 * See: https://github.com/vercel/next.js/discussions/11209
 */
export function stripUndefined<T>(source: T): T {
  return JSON.parse(JSON.stringify(source)) as T
}
