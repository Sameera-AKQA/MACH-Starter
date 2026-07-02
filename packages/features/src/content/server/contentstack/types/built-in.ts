export type QueryResult<T> = [T[], number]
export type Entry<T> = T & {
  uid: string
}

export interface ContentstackAsset {
  _version: number
  is_dir: boolean
  uid: string
  content_type: string
  created_at: string
  created_by: string
  description?: string
  file_size: string
  filename: string
  parent_uid: string
  title: string
  updated_at: string
  updated_by: string
  url: string
  dimension?: {
    width?: number
    height?: number
  }
}

export interface UrlFields {
  url: string
  locale: string
}

export interface JsonRteFields {
  uid: string
  type: string
  attrs: Record<string, string> & { id?: string; style?: Record<string, string>; inline?: boolean }
  children: Array<JsonRteFields | JsonRteText>
}

export interface JsonRteText {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  code?: boolean
  strikethrough?: boolean
}
