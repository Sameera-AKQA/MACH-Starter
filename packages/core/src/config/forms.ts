export interface AirtableConfig {
  url?: string
  apiKey: string
  tableName: string
  baseId: string
}

export const AIRTABLE_CONFIG: AirtableConfig = {
  url: process.env.AIRTABLE_BASE_URL ?? '',
  apiKey: process.env.AIRTABLE_API_KEY ?? '',
  tableName: process.env.AIRTABLE_TABLE_NAME ?? '',
  baseId: process.env.AIRTABLE_BASE_ID ?? '',
}
