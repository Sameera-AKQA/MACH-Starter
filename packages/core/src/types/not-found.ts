import { ImageData } from './base'
import { MenuData } from './navigation'
import { WithPreviewDetails } from './preview'

export interface NotFoundProps extends WithPreviewDetails {
  locale: string
  title: string
  heading: string
  body?: string
  image?: ImageData
  menu?: MenuData
}

export interface GetNotFound {
  (locale: string, draftMode?: boolean, previewHash?: string): Promise<NotFoundProps>
}
