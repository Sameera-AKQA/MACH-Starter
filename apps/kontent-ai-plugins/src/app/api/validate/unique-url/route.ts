import { UniqueValidationRequestBody } from 'custom-element'

import { PageContentType } from '@repo/features/content/server/kontent.ai/types/content-types'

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

  const { value, currentItemId, environmentId } = body

  const pageContentTypes = Object.values(PageContentType)

  const isUnique = await checkUniqueness(value, 'slug', currentItemId, environmentId, pageContentTypes || undefined)

  return Response.json({ isUnique }, { status: 200 })
}
