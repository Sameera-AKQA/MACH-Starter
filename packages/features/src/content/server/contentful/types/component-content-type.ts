import { Asset, Entry } from 'contentful'

import { AspectRatio, ImageAlignment, LayoutField, PageComponentTypes, SocialLinkType } from '@repo/core/types'

import { EntryFields, UrlFields } from './built-in'
import { JsonRteFields, JsonRteText } from './content-types'

export interface SeoFields {
  title: string
  description: string
  keywords: string
  image?: Asset
  noIndex: boolean
}

export type Reference<T> = Entry<T>

export interface BannerFields {
  type: string
  body: JsonRteFields | JsonRteText
}

export interface CombinedLinkFields {
  title: string
  // page template may not have url / slugs for special page templates, such as homepage, contact us page etc
  referenceLink?: Reference<Partial<UrlFields>>
  externalLink?: string
  file?: Asset
}

export interface SocialLinkFields {
  title: string
  type: SocialLinkType
  link: string
}

export interface MenuGroupFields {
  title: string
  items: Reference<EntryFields<CombinedLinkFields>>[]
}

export interface SingleImageFields {
  image: Asset
  withCaption: boolean
  caption?: string
  aspectRatio?: AspectRatio
}

export interface RichTextFields {
  content: JsonRteFields | JsonRteText
}

export interface RichTextSectionFields extends RichTextFields {
  image?: Asset
  imageCaption?: string
  imageAspectRatio?: AspectRatio
  imageAlignment?: ImageAlignment
  hideImageOnMobile?: boolean
}

interface ImageCarouselItemFields {
  caption?: string
  image: Asset
}

export interface ImageCarouselFields {
  items: Reference<ImageCarouselItemFields>[]
  withCaption: boolean
  aspectRatio?: AspectRatio
}

export interface SingleVideoFields {
  videoUrl: string
  thumbnail: Asset
  displayDarkPlayIcon: boolean
  autoplay: boolean
  loop: boolean
}

export interface VideoCarouselFields {
  videos: Reference<SingleVideoFields>[]
}

interface AccordionItemFields {
  heading: string
  content: JsonRteFields | JsonRteText
}

export interface AccordionFields {
  title?: string
  items: Reference<AccordionItemFields>[]
}

export interface AssetItemFields {
  heading: string
  body?: string
  file: Asset
}
export interface AssetLibraryFields {
  heading: string
  body?: string
  assets: Reference<AssetItemFields>[]
}

export interface RelatedContentFields {
  title: string
  items: Reference<FeatureItemFields>[]
}

export interface FeatureItemFields {
  title: string
  body: string
  image: Asset
  link?: Reference<CombinedLinkFields>
}
export interface FeaturesFields {
  title: string
  layout: LayoutField
  items: Reference<FeatureItemFields>[]
}

export interface HeroFields {
  title: string
  body: string
  layout: LayoutField
  image?: Asset
  video?: Reference<SingleVideoFields>
}

export interface CategoryFields {
  key: string
  title: string
  link?: Reference<CombinedLinkFields>
}

export interface NewsListingFields {
  heading: string
  category?: Reference<CategoryFields>
  description?: string
}

export interface ArticleFields {
  title: string
  url: string
  publishedDate: string
  author: string
  intro: string
  category?: Reference<CategoryFields>
}

export interface NewsletterSubscriptionFields extends BaseFormFields {
  title: string
  emailInputPlaceholder: string
  privacyPolicyText?: string
  privacyPolicyPageLink?: Reference<CombinedLinkFields>
}

export interface TeamProfilesFields {
  title: string
  body: string
  profiles: Reference<ProfileFields>[]
}

export interface ProfileFields {
  name: string
  bio: string
  picture: Asset
  designation?: string
  link?: Reference<CombinedLinkFields>
}

export interface InteractiveMapFields {
  mapId?: string
  title: string
  allLocationsLabel?: string
  categories: Reference<CategoryFields>[]
}

export interface ContactDetailsFields {
  socialHeading?: string
  socialLinks?: Reference<SocialLinkFields>[]
  addressHeading?: string
  address?: string
  email?: string
}

export interface FormFieldFields {
  label: string
  placeholder: string
}

interface BaseFormFields {
  title?: string
  description: string
  primaryButtonText: string
  successMessage: string
  errorMessage: string
}

export interface EnquiryFormFields extends BaseFormFields {
  nameField: Reference<FormFieldFields>
  emailField: Reference<FormFieldFields>
  messageField: Reference<FormFieldFields>
}

export interface GenericEmbedComponentFields {
  heading: string
  url: string
}

type ComponentFields =
  | SingleImageFields
  | SeoFields
  | RichTextSectionFields
  | ImageCarouselFields
  | SingleVideoFields
  | VideoCarouselFields
  | AccordionFields
  | AssetLibraryFields
  | FeaturesFields
  | HeroFields
  | NewsListingFields
  | RelatedContentFields
  | NewsletterSubscriptionFields
  | TeamProfilesFields
  | BannerFields
  | InteractiveMapFields
  | GenericEmbedComponentFields

export type ComponentItem = { componentName: PageComponentTypes } & ComponentFields
