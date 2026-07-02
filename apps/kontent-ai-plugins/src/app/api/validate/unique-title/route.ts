import { UniqueValidationRequestBody } from 'custom-element'

import { checkUniqueness } from '@app/utils/unique-field-helpers'

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json()) as UniqueValidationRequestBody

  if (
    !body ||
    !body.value ||
    !body.currentItemId ||
    !body.environmentId ||
    typeof body.value !== 'string' ||
    typeof body.currentItemId !== 'string' ||
    typeof body.environmentId !== 'string'
  ) {
    return Response.json('Bad request', { status: 400 })
  }

  const { value, contentTypes, currentItemId, environmentId } = body

  const isUnique = await checkUniqueness(value, 'title', currentItemId, environmentId, contentTypes || undefined)

  return Response.json({ isUnique }, { status: 200 })
}
