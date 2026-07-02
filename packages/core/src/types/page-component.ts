import {
  AspectRatio,
  Category,
  ImageAlignment,
  ImageData,
  LayoutDirection,
  LinkData,
  MessageStatusType,
  SocialLink,
  VideoData,
} from './base'
import { EnquiryFormProps } from './forms'
import { WithPreviewDetails } from './preview'
import { RichTextNode } from './rich-text'

export enum PageComponentType {
  accordion = 'accordion',
  assetLibrary = 'assetLibrary',
  banner = 'banner',
  enquiryForm = 'enquiryForm',
  features = 'features',
  genericEmbedComponent = 'genericEmbedComponent',
  hero = 'hero',
  imageCarousel = 'imageCarousel',
  interactiveMap = 'interactiveMap',
  newsletterSubscription = 'newsletterSubscription',
  newsListing = 'newsListing',
  relatedContent = 'relatedContent',
  richText = 'richText',
  richTextSection = 'richTextSection',
  singleImage = 'singleImage',
  singleVideo = 'singleVideo',
  teamProfiles = 'teamProfiles',
  videoCarousel = 'videoCarousel',
}
export type PageComponentTypes = keyof typeof PageComponentType

export type PageComponent =
  | { [PageComponentType.hero]: HeroProps }
  | { [PageComponentType.features]: FeaturesProps }
  | { [PageComponentType.relatedContent]: RelatedContentProps }
  | { [PageComponentType.singleImage]: SingleImageProps }
  | { [PageComponentType.imageCarousel]: ImageCarouselProps }
  | { [PageComponentType.singleVideo]: SingleVideoProps }
  | { [PageComponentType.videoCarousel]: VideoCarouselProps }
  | { [PageComponentType.teamProfiles]: TeamProfilesProps }
  | { [PageComponentType.assetLibrary]: AssetLibraryProps }
  | { [PageComponentType.accordion]: AccordionProps }
  | { [PageComponentType.interactiveMap]: InteractiveMapProps }
  | { [PageComponentType.banner]: BannerProps }
  | { [PageComponentType.newsListing]: NewsListingProps }
  | { [PageComponentType.enquiryForm]: EnquiryFormProps }
  | { [PageComponentType.richTextSection]: RichTextSectionProps }
  | { [PageComponentType.newsletterSubscription]: NewsletterSubscriptionProps }
  | { [PageComponentType.genericEmbedComponent]: GenericEmbedComponentProps }

export interface BaseComponentProps extends WithPreviewDetails {
  /**Flag set to true when the component is the first dynamic component */
  isFirstComponent?: boolean
}

export interface RelatedContentProps extends BaseComponentProps {
  title: string
  items: FeatureItem[]
}

export interface ArticleListing extends WithPreviewDetails {
  id: string
  title: string
  url: string
  publishedDate: string
  author: string
  intro: string
  category?: Category
}

export interface HeroProps extends BaseComponentProps {
  title: string
  body: string
  layout: LayoutDirection
  media?: ImageData | VideoData
}

export interface FeatureItem extends WithPreviewDetails {
  title: string
  body: string
  image: ImageData
  link?: LinkData
}

export interface FeaturesProps extends BaseComponentProps {
  title: string
  layout: LayoutDirection
  items: FeatureItem[]
}

export interface SingleImageProps extends BaseComponentProps {
  id?: string
  image: ImageData
  withCaption: boolean
  caption?: string
  aspectRatio?: AspectRatio
}

export interface ImageCarouselItemProps extends WithPreviewDetails {
  image: ImageData
  caption?: string
}

export interface ImageCarouselProps extends BaseComponentProps {
  items: ImageCarouselItemProps[]
  withCaption: boolean
  aspectRatio?: AspectRatio
}

export interface SingleVideoProps extends BaseComponentProps {
  video?: VideoData
  removeMargin?: boolean
}

export interface VideoCarouselProps extends BaseComponentProps {
  videos: VideoData[]
}

export interface FileData {
  title: string
  fileName: string
  fileSize: string
  url: string
}

export interface AssetItem extends WithPreviewDetails {
  heading: string
  file: FileData
  body?: string
}

export interface AssetLibraryProps extends BaseComponentProps {
  heading: string
  body?: string
  assets: AssetItem[]
}

export interface ProfileData extends WithPreviewDetails {
  name: string
  bio: string
  picture: ImageData
  designation?: string
  link?: LinkData
}

export interface TeamProfilesProps extends BaseComponentProps {
  title: string
  body: string
  profiles: ProfileData[]
}

export interface RichTextSectionProps extends BaseComponentProps {
  node: RichTextNode
  image?: ImageData
  imageCaption?: string
  imageAspectRatio?: AspectRatio
  imageAlignment?: ImageAlignment
  hideImageOnMobile?: boolean
}

export interface AccordionItem extends WithPreviewDetails {
  heading: string
  body: RichTextNode
}

export interface AccordionProps extends BaseComponentProps {
  title?: string
  items: AccordionItem[]
}

export interface MapLocation {
  title: string
  category: Category
  position: google.maps.LatLngLiteral
  body?: string
  linkTitle?: string
}

export interface InteractiveMapProps extends BaseComponentProps {
  mapId?: string
  title: string
  allLocationsLabel?: string
  locations: MapLocation[]
}

export interface BannerProps extends BaseComponentProps {
  type: MessageStatusType
  body: RichTextNode
}

export interface NewsListingProps extends BaseComponentProps {
  heading: string
  description?: string
  latestArticles: ArticleListing[]
}

export interface NewsletterSubscriptionProps extends BaseComponentProps {
  title: string
  description: string
  emailInputPlaceholder: string
  primaryButtonText: string
  successMessage: string
  errorMessage: string
  privacyPolicyText?: string
  privacyPolicyPageLink?: LinkData
}

export interface ContactDetailsProps extends BaseComponentProps {
  socialHeading?: string
  socialItems?: SocialLink[]
  addressHeading?: string
  address?: string
  email?: string
}

export interface GenericEmbedComponentProps extends BaseComponentProps {
  heading: string
  url?: string
  allowFullScreen?: boolean
}
