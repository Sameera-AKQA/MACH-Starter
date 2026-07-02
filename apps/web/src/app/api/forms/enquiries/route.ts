import { NextRequest, NextResponse } from 'next/server'

import { AIRTABLE_CONFIG, AirtableConfig } from '@repo/core/config/forms'
import { EnquiryFormSchema } from '@repo/core/types'

import { validateEnquiry } from '@repo/features/forms/enquiry'

export const dynamic = 'force-dynamic'

interface AirtableRequestBody {
  fields: AirtableFields
}

interface AirtableFields {
  Name: string
  Email: string
  Message: string
}

async function createAirtableRecord(body: AirtableRequestBody, env: AirtableConfig): Promise<Response> {
  return fetch(`${env.url}/${env.baseId}/${encodeURIComponent(env.tableName)}`, {
    method: 'POST',
    body: JSON.stringify(body),
    cache: 'no-store',
    headers: {
      Authorization: `Bearer ${env.apiKey}`,
      'Content-type': 'application/json',
    },
  })
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
    }

    if (!validateEnquiry(body as Partial<EnquiryFormSchema>)) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 })
    }

    const data = body as EnquiryFormSchema

    console.info(`Creating Airtable record: ${data.name} (${data.email})`)

    const airtableBody: AirtableRequestBody = {
      fields: {
        Name: data.name,
        Email: data.email,
        Message: data.message,
      },
    }

    const response = await createAirtableRecord(airtableBody, AIRTABLE_CONFIG)

    if (response.ok) {
      return NextResponse.json({ message: 'OK' }, { status: 202 })
    }

    return NextResponse.json({ error: response.statusText || 'Upstream error' }, { status: 500 })
  } catch (err) {
    console.warn(err)
    return NextResponse.json({ error: 'There is an error with the request' }, { status: 500 })
  }
}
