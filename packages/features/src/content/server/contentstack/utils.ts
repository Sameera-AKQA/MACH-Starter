export async function forLocales<T>(
  locales: readonly string[],
  fn: (locale: string) => Promise<T>,
): Promise<Record<string, T>> {
  const results = await Promise.all(
    locales.map(async (locale) => {
      const result = await fn(locale)
      return [locale, result] as const
    }),
  )
  return Object.fromEntries(results)
}

/**
 * Generates arguments for a call to the Contentstack's SDK's  `Query.only` method.
 * @param referencePath - The path to the reference field containing a URL.
 * @returns An array that can be spread into an `only` method call.
 *
 * Example:
 * ```
 * query.only(...urlReferenceArgs('some.nested.reference'))
 * ```
 */
export function urlReference(referencePath: string): [string, string[]] {
  return [referencePath, ['_content_type_uid', 'url']] as [string, string[]]
}
