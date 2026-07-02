import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export function GET(): NextResponse {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
