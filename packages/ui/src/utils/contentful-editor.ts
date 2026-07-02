export function contentfulTags(entryId: string, fieldId: string): Record<string, string> {
  if (!entryId || !fieldId) return {}

  return {
    'data-contentful-entry-id': entryId,
    'data-contentful-field-id': fieldId,
  }
}
