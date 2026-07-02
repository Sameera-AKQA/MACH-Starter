export type ContentstackEditTag = Record<'data-cslp', string>

export interface ContentstackEditTags {
  /**
   * Live Preview edit-tag map injected by Contentstack's `addEditableTags()`.
   * The `$` key name is fixed by the SDK (not chosen by this codebase) and is preserved when camelizing entries.
   * Each leaf value is a `data-cslp` attribute that ties a field to its entry path for editing in Live Preview.
   * @see https://www.contentstack.com/academy/courses/implementing-live-preview/live-edit-tags
   */
  $?: Record<string, ContentstackEditTag | ContentstackEditTags>
}

export interface PreviewDetails {
  entryId?: string
  editTags?: ContentstackEditTags
}

export interface WithPreviewDetails {
  previewDetails?: PreviewDetails
}
