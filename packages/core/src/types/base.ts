import type { WithPreviewDetails } from './preview'

export type MessageStatusType = 'info' | 'success' | 'warning' | 'error'

export type LayoutDirection = Lowercase<LayoutField>

export type LayoutField = 'Columns' | 'Stacked'

export type ImageAlignment = 'left' | 'right'

export type AspectRatio = '16:9' | '3:2' | '1:1' | 'original'

export type SocialLinkType = 'facebook' | 'twitter' | 'instagram' | 'youtube' | 'linkedin'

export interface SocialLink {
  title: string
  href: string
  type: SocialLinkType
}

export interface ImageData {
  url?: string
  contentType: string
  alt: string
  width?: number
  height?: number
}

export interface AssetData {
  url: string
  contentType: string
  alt: string
  fileName: string
  size?: number
  width?: number
  height?: number
}

export interface VideoData extends WithPreviewDetails {
  videoUrl: string
  thumbnail?: ImageData
  displayDarkPlayIcon?: boolean
  autoPlay?: boolean
  loop?: boolean
}

export interface LinkData extends WithPreviewDetails {
  title: string
  href: string
}

export interface Category {
  id: string
  key: string
  title: string
  link?: LinkData
}

export interface LocalizedGetter<T, TOptions = never> {
  (locales: readonly string[], options?: TOptions): Promise<Record<string, T>>
}
