import { IContentItemSystemAttributes, type Elements } from '@kontent-ai/delivery-sdk'

import { PageComponentTypes, PageContentType } from '@repo/core/types'

export type LinkedItem<TElements> = {
  system: IContentItemSystemAttributes<PageComponentTypes | PageContentType>
  elements: TElements
}

export type CustomLinkedItem<TElements> = Elements.CustomElement<LinkedItem<TElements>[]>

export interface CategoryFields {
  key: Elements.TextElement
  title: Elements.TextElement
  link?: CustomLinkedItem<CombinedLinkFields>
}

export type ReferenceLinkFields = {
  title: Elements.TextElement
  slug?: Elements.UrlSlugElement
}

export interface SeoFields {
  seo__title: Elements.TextElement
  seo__description: Elements.TextElement
  seo__keywords: Elements.TextElement
  seo__image: Elements.AssetsElement
  seo__no_index: Elements.MultipleChoiceElement
}

export interface MenuGroupFields {
  title: Elements.TextElement
  items: CustomLinkedItem<CombinedLinkFields>
}

export interface SocialLinkFields {
  title: Elements.TextElement
  type: Elements.MultipleChoiceElement
  link: Elements.TextElement
}

export interface SingleImageFields {
  image: Elements.AssetsElement
  with_caption: Elements.MultipleChoiceElement
  caption?: Elements.TextElement
  aspect_ratio?: Elements.MultipleChoiceElement
}

export interface BannerFields {
  type: Elements.MultipleChoiceElement
  body: Elements.RichTextElement
}

export interface CombinedLinkFields {
  title: Elements.TextElement
  reference_link?: CustomLinkedItem<ReferenceLinkFields>
  external_link?: Elements.TextElement
  file?: Elements.AssetsElement
}

export interface FeatureItemFields {
  title: Elements.TextElement
  body: Elements.TextElement
  image: Elements.AssetsElement
  link?: CustomLinkedItem<CombinedLinkFields>
}

export interface FeaturesFields {
  title: Elements.TextElement
  layout: Elements.MultipleChoiceElement
  items: CustomLinkedItem<FeatureItemFields>
}

export interface RichTextFields {
  title?: Elements.TextElement
  content: Elements.RichTextElement
}

export interface RichTextSectionFields extends RichTextFields {
  image?: Elements.AssetsElement
  image_caption?: Elements.TextElement
  image_aspect_ratio?: Elements.MultipleChoiceElement
  image_alignment?: Elements.MultipleChoiceElement
  hide_image_on_mobile?: Elements.MultipleChoiceElement
}

interface ImageCarouselItemFields {
  caption?: Elements.TextElement
  image: Elements.AssetsElement
}

export interface ImageCarouselFields {
  items: CustomLinkedItem<ImageCarouselItemFields>
  with_caption: Elements.MultipleChoiceElement
  aspect_ratio?: Elements.MultipleChoiceElement
}

export interface SingleVideoFields {
  video_url: Elements.TextElement
  thumbnail: Elements.AssetsElement
  display_dark_play_icon: Elements.MultipleChoiceElement
  autoplay: Elements.MultipleChoiceElement
  loop: Elements.MultipleChoiceElement
}

export interface VideoCarouselFields {
  videos: CustomLinkedItem<SingleVideoFields>
}

interface AccordionItemFields {
  heading: Elements.TextElement
  content: Elements.RichTextElement
}

export interface AccordionFields {
  title?: Elements.TextElement
  items: CustomLinkedItem<AccordionItemFields>
}

interface AssetItemFields {
  heading: Elements.TextElement
  body?: Elements.TextElement
  file: Elements.AssetsElement
}

export interface AssetLibraryFields {
  heading: Elements.TextElement
  body?: Elements.TextElement
  assets: CustomLinkedItem<AssetItemFields>
}

export interface StatsFields {
  value: Elements.TextElement
  label: Elements.TextElement
}

export interface HeroFields {
  title: Elements.TextElement
  body: Elements.TextElement
  layout: Elements.MultipleChoiceElement
  image?: Elements.AssetsElement
  video?: CustomLinkedItem<SingleVideoFields>
  stats?: CustomLinkedItem<StatsFields>
}

export interface NewsListingFields {
  heading: Elements.TextElement
  category?: CustomLinkedItem<CategoryFields>
  description?: Elements.TextElement
}

export interface ArticleFields {
  title: Elements.TextElement
  slug: Elements.UrlSlugElement
  published_date: Elements.DateTimeElement
  author: Elements.TextElement
  intro: Elements.TextElement
  category?: CustomLinkedItem<CategoryFields>
}

export interface NewsletterSubscriptionFields {
  title: Elements.TextElement
  description: Elements.TextElement
  email_input_placeholder: Elements.TextElement
  primary_button_text: Elements.TextElement
  success_message: Elements.TextElement
  error_message: Elements.TextElement
  privacy_policy_text?: Elements.TextElement
  privacy_policy_page_link?: CustomLinkedItem<CombinedLinkFields>
}

export interface ProfileFields {
  name: Elements.TextElement
  bio: Elements.TextElement
  picture: Elements.AssetsElement
  designation?: Elements.TextElement
  link?: CustomLinkedItem<CombinedLinkFields>
}

export interface TeamProfilesFields {
  title: Elements.TextElement
  body: Elements.TextElement
  profiles: CustomLinkedItem<ProfileFields>
}

export interface InteractiveMapFields {
  mapId?: Elements.TextElement
  title: Elements.TextElement
  all_locations_label?: Elements.TextElement
  categories: CustomLinkedItem<CategoryFields>
}

export interface GenericEmbedComponentFields {
  heading: Elements.TextElement
  url: Elements.TextElement
}

export interface RelatedContentFields {
  title: Elements.TextElement
  items: CustomLinkedItem<FeatureItemFields>
}

export interface SocialLinkFields {
  title: Elements.TextElement
  type: Elements.MultipleChoiceElement
  link: Elements.TextElement
}

export interface ContactDetailsFields {
  socialHeading?: Elements.TextElement
  socialLinks?: CustomLinkedItem<SocialLinkFields>
  addressHeading?: Elements.TextElement
  address?: Elements.TextElement
  email?: Elements.TextElement
}

export interface FormFieldFields {
  label: Elements.TextElement
  placeholder: Elements.TextElement
}

interface BaseFormFields {
  title?: Elements.TextElement
  description: Elements.TextElement
  primaryButtonText: Elements.TextElement
  successMessage: Elements.TextElement
  errorMessage: Elements.TextElement
}

export interface EnquiryFormFields extends BaseFormFields {
  nameField: CustomLinkedItem<FormFieldFields>
  emailField: CustomLinkedItem<FormFieldFields>
  messageField: CustomLinkedItem<FormFieldFields>
}

export type ComponentFields =
  | SingleImageFields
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
