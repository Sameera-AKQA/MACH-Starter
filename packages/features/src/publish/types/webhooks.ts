export type ContentstackWebhookData =
  | {
      entry: {
        uid: string
        locale: string
      }
    }
  | {
      asset: {
        uid: string
      }
    }
export interface ContentstackEntryWebhookContent {
  module: 'entry'
  data: {
    entry: {
      uid: string
      locale: string
    }
    content_type: {
      uid: string
    }
  }
}
export interface ContentstackAssetWebhookContent {
  module: 'asset'
  data: {
    asset: {
      uid: string
    }
  }
}
export type ContentstackWebhookRequest = {
  triggered_at: string
  event: 'publish' | 'publish.success' | 'unpublish' | 'unpublish.success'
} & (ContentstackEntryWebhookContent | ContentstackAssetWebhookContent)
