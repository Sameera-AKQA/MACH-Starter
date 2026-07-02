import { AspectRatio, LayoutField, MessageStatusType, SocialLinkType } from '@repo/core/types'

import { ContentstackAsset, JsonRteFields, JsonRteText } from './built-in'

export type SeoFields = {
  title: string
  description: string
  keywords: string
  image?: ContentstackAsset
  no_index: boolean
}

export interface InternalLinkFields {
  reference?: InternalLinkReferenceFields[]
  title?: string
}

export interface InternalLinkReferenceFields {
  uid: string
  _content_type_uid: string
  url: string
}

export interface MenuFields {
  title: string
  items: MenuItemFields[]
}

export type MenuItemFields =
  | {
      external: ExternalLinkFields
    }
  | {
      internal: InternalLinkFields
    }
  | {
      file: FileLinkFields
    }

export interface ExternalLinkFields {
  link: LinkFields
}

export interface FileLinkFields {
  title: string
  reference: ContentstackAsset
}

export interface LinkFields {
  title: string
  href: string
}

export interface SocialLinkFields {
  items: {
    type: SocialLinkType
    link: LinkFields
  }[]
}

export interface CombinedLinkFields {
  title?: string
  internal: InternalLinkReferenceFields[]
  external: LinkFields
  file: ContentstackAsset | null
}

export interface FeatureItemFields {
  title: string
  body: string
  image: ContentstackAsset
  logos: ContentstackAsset[]
  link: CombinedLinkFields
}
export interface FeaturesFields {
  title: string
  layout: 'Columns' | 'Stacked'
  items: FeatureItemFields[]
}

export interface VideoFields {
  video_url?: string
  thumbnail?: ContentstackAsset
  display_dark_play_icon: boolean
  autoplay: boolean
  loop: boolean
}

export interface HeroFields {
  title: string
  body: string
  layout: LayoutField
  image?: ContentstackAsset
  video?: VideoFields
}

export interface AssetLibraryFields {
  heading: string
  body: string
  assets: AssetItemFields[]
}
export interface AssetItemFields {
  heading: string
  body: string
  file: ContentstackAsset
}

export interface TeamProfilesFields {
  title: string
  body: string
  profiles: ProfileFields[]
}

export interface ProfileFields {
  name: string
  bio: string
  picture: ContentstackAsset
  designation?: string
  link?: CombinedLinkFields
}

export interface RelatedContentFields {
  title: string
  items: FeatureItemFields[]
}

export interface SingleImageFields {
  image: ContentstackAsset
  with_caption: boolean
  caption?: string
  aspect_ratio?: AspectRatio
}

export interface ImageCarouselItemFields {
  image: ContentstackAsset
  caption?: string
}

export interface ImageCarouselFields {
  items: ImageCarouselItemFields[]
  with_caption: boolean
  aspect_ratio?: AspectRatio
}

export interface SingleVideoFields {
  video: VideoFields
}

export interface VideoCarouselFields {
  videos: VideoFields[]
}

export interface RichTextFields {
  content: JsonRteFields | JsonRteText
}

export interface RichTextSectionFields extends RichTextFields {
  image?: ContentstackAsset
  imageCaption?: string
  imageAspectRatio?: string
  imageAlignment?: 'Left' | 'Right'
  hideImageOnMobile?: boolean
}

export interface AccordionFields {
  title?: string
  items: AccordionItem[]
}
export interface AccordionItem {
  heading: string
  content: JsonRteFields | JsonRteText
}

export interface CategoryFields {
  uid: string
  key: string
  title: string
  link?: InternalLinkFields
}

export interface ArticleListingFields {
  uid: string
  title: string
  url: string
  published_date: string
  author: string
  intro: string
  category?: CategoryFields[]
}

export interface InteractiveMapFields {
  map_id?: string
  title: string
  all_locations_label?: string
  categories: CategoryFields[]
}
export interface EnquiryFormFormFields {
  title?: string
  description: string
  form_data: EnquiryFormFields
}

export interface ContactDetailsFields {
  social_heading?: string
  social_links?: SocialLinkFields
  address_heading?: string
  address?: string
  email?: string
}
export interface BannerFields {
  type: MessageStatusType
  body: JsonRteFields | JsonRteText
}

export interface NewsListingFields {
  heading: string
  category: CategoryFields[]
  description?: string
}

export interface EnquiryFormFields extends BaseFormFields {
  name_field: FormField
  email_field: FormField
  message_field: FormField
}
export interface BaseFormFields {
  primary_button_text: string
  success_message: string
  error_message: string
}

export interface FormField {
  label: string
  placeholder: string
}

export interface IconList {
  icon: ContentstackAsset
}

export interface GenericEmbedComponentFields {
  heading: string
  url: LinkFields
}

export type ComponentFields =
  | { accordion: AccordionFields }
  | { asset_library: AssetLibraryFields }
  | { banner: BannerFields }
  | { features: FeaturesFields }
  | { generic_embed_component: GenericEmbedComponentFields }
  | { hero: HeroFields }
  | { image_carousel: ImageCarouselFields }
  | { interactive_map: InteractiveMapFields }
  | { news_listing: NewsListingFields }
  | { related_content: RelatedContentFields }
  | { rich_text: RichTextFields }
  | { rich_text_section: RichTextSectionFields }
  | { single_image: SingleImageFields }
  | { single_video: SingleVideoFields }
  | { team_profiles: TeamProfilesFields }
  | { video_carousel: VideoCarouselFields }
