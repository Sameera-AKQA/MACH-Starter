import { getPreviewItems } from '@repo/features/content/server/kontent.ai/sdk'

export const isValidEnvironment = (id: string): boolean => {
  const validEnvironments = process.env.VALID_ENVIRONMENTS ?? ''

  const validEnvironmentIds = validEnvironments
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
  return validEnvironmentIds.includes(id)
}

export const checkUniqueness = async (
  valueToCheck: string,
  fieldName: string,
  currentItemId: string,
  environmentId: string,
  contentTypes?: string[],
): Promise<boolean> => {
  if (!valueToCheck || !isValidEnvironment(environmentId)) return false

  try {
    const previewItems = await getPreviewItems(environmentId, (query) => {
      let extendedQuery = query.withCustomParameter(`elements.${fieldName}`, valueToCheck)

      if (contentTypes && contentTypes.length > 0) {
        extendedQuery = extendedQuery.types(contentTypes)
      }

      return extendedQuery
    })

    const isUnique = previewItems.every((item: { system: { id: string } }) => currentItemId === item.system.id)

    return isUnique
  } catch (err) {
    console.error(err)
    return false
  }
}
