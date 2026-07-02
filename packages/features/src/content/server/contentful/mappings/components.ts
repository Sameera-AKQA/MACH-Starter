import { IS_PRODUCTION } from '@repo/core/config/environment'
import {
  AccordionProps,
  AssetLibraryProps,
  BannerProps,
  FeaturesProps,
  GenericEmbedComponentProps,
  HeroProps,
  ImageCarouselProps,
  InteractiveMapProps,
  LayoutDirection,
  MessageStatusType,
  NewsListingProps,
  NewsletterSubscriptionProps,
  PageComponent,
  PageComponentType,
  RichTextSectionProps,
  SingleImageProps,
  SingleVideoProps,
  TeamProfilesProps,
  VideoCarouselProps,
  VideoData,
} from '@repo/core/types'
import { isDefined, isTruthy } from '@repo/core/utils/guards'

import { getArticleListing } from '../get-article-listing'
import { getMapLocationsByCategory } from '../get-map-locations-by-category'
import {
  AccordionFields,
  AssetLibraryFields,
  BannerFields,
  ComponentItem,
  FeaturesFields,
  GenericEmbedComponentFields,
  HeroFields,
  ImageCarouselFields,
  InteractiveMapFields,
  NewsListingFields,
  NewsletterSubscriptionFields,
  RelatedContentFields,
  RichTextFields,
  RichTextSectionFields,
  SingleImageFields,
  SingleVideoFields,
  TeamProfilesFields,
  VideoCarouselFields,
} from '../types/component-content-type'
import { normalizeEntry } from '../utils'
import { mapCategory, mapCombinedLink, mapFeatureItem, mapFile, mapImage, mapRelatedContent } from './general'
import { mapJsonRte } from './json-rte'

export async function mapComponents(components: ComponentItem[] | undefined, locale: string): Promise<PageComponent[]> {
  const results = await Promise.all(
    components?.map(async (component) => {
      switch (component.componentName) {
        case PageComponentType.singleImage: {
          return { [PageComponentType.singleImage]: mapSingleImage(component as SingleImageFields) }
        }
        case PageComponentType.richTextSection: {
          return { [PageComponentType.richTextSection]: mapRichTextSection(component as RichTextSectionFields) }
        }
        case PageComponentType.richText: {
          return { [PageComponentType.richTextSection]: mapRichText(component as RichTextFields) }
        }
        case PageComponentType.imageCarousel: {
          return { [PageComponentType.imageCarousel]: mapImageCarousel(component as ImageCarouselFields) }
        }
        case PageComponentType.singleVideo: {
          return { [PageComponentType.singleVideo]: mapSingleVideo(component as SingleVideoFields) }
        }
        case PageComponentType.videoCarousel: {
          return { [PageComponentType.videoCarousel]: mapVideoCarousel(component as VideoCarouselFields) }
        }
        case PageComponentType.accordion: {
          return { [PageComponentType.accordion]: mapAccordion(component as AccordionFields) }
        }
        case PageComponentType.assetLibrary: {
          return { [PageComponentType.assetLibrary]: mapAssetLibrary(component as AssetLibraryFields) }
        }
        case PageComponentType.features: {
          return { [PageComponentType.features]: mapFeature(component as FeaturesFields) }
        }
        case PageComponentType.hero: {
          return { [PageComponentType.hero]: mapHero(component as HeroFields) }
        }
        case PageComponentType.newsListing: {
          return { [PageComponentType.newsListing]: await mapNewsListing(component as NewsListingFields, locale) }
        }
        case PageComponentType.relatedContent: {
          const relatedContent = mapRelatedContent(component as RelatedContentFields)
          return relatedContent ? { [PageComponentType.relatedContent]: relatedContent } : undefined
        }
        case PageComponentType.newsletterSubscription: {
          return {
            [PageComponentType.newsletterSubscription]: mapNewsletterSubscription(
              component as NewsletterSubscriptionFields,
            ),
          }
        }
        case PageComponentType.teamProfiles: {
          return { [PageComponentType.teamProfiles]: mapTeamProfiles(component as TeamProfilesFields) }
        }
        case PageComponentType.interactiveMap: {
          const interactiveMap = await mapInteractiveMap(component as InteractiveMapFields, locale)
          return interactiveMap ? { [PageComponentType.interactiveMap]: interactiveMap } : undefined
        }
        case PageComponentType.banner: {
          return { [PageComponentType.banner]: mapBanner(component as BannerFields) }
        }
        case PageComponentType.genericEmbedComponent: {
          const embedComponent = mapGenericEmbedComponent(component as GenericEmbedComponentFields)
          return embedComponent ? { [PageComponentType.genericEmbedComponent]: embedComponent } : undefined
        }
        default:
          if (!IS_PRODUCTION) {
            console.warn('Unexpected Component name in mapping', component.componentName)
          }
      }
    }) ?? [],
  )

  return results.filter(isDefined)
}

function mapBanner({ type, body, entryId }: BannerFields & { entryId?: string }): BannerProps {
  return {
    type: type as MessageStatusType,
    body: mapJsonRte(body),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapSingleImage({
  image,
  withCaption,
  caption,
  aspectRatio,
  entryId,
}: SingleImageFields & { entryId?: string }): SingleImageProps {
  return {
    image: mapImage(image),
    withCaption,
    caption,
    aspectRatio,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapRichTextSection({
  content,
  image,
  imageCaption,
  imageAlignment,
  imageAspectRatio,
  hideImageOnMobile,
  entryId,
}: RichTextSectionFields & { entryId?: string }): RichTextSectionProps {
  return {
    node: mapJsonRte(content),
    image: mapImage(image),
    imageCaption,
    imageAlignment,
    imageAspectRatio,
    hideImageOnMobile,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapRichText({ content, entryId }: RichTextFields & { entryId?: string }): RichTextSectionProps {
  return { node: mapJsonRte(content), previewDetails: entryId ? { entryId } : undefined }
}

function mapImageCarousel({
  items,
  withCaption,
  aspectRatio,
  entryId,
}: ImageCarouselFields & { entryId?: string }): ImageCarouselProps {
  return {
    items: items
      .map((entry) => {
        const image = normalizeEntry(entry)
        return (
          image && {
            image: mapImage(image?.image),
            caption: image?.caption ?? '',
            previewDetails: image.sys?.id ? { entryId: image.sys.id } : undefined,
          }
        )
      })
      .filter(isTruthy),
    withCaption,
    aspectRatio,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapSingleVideo(video: SingleVideoFields & { entryId?: string }): SingleVideoProps {
  return {
    video: mapVideo(video),
    previewDetails: video.entryId ? { entryId: video.entryId } : undefined,
  }
}

function mapVideoCarousel({ videos, entryId }: VideoCarouselFields & { entryId?: string }): VideoCarouselProps {
  return {
    videos: videos
      .map((entry) => {
        const video = normalizeEntry(entry)
        return video && mapVideo({ ...video, entryId: video.sys?.id })
      })
      .filter(isTruthy),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapVideo({
  videoUrl,
  thumbnail,
  autoplay,
  loop,
  displayDarkPlayIcon,
  entryId,
}: SingleVideoFields & { entryId?: string }): VideoData | undefined {
  if (!videoUrl) return undefined
  return {
    videoUrl,
    thumbnail: mapImage(thumbnail),
    autoPlay: autoplay,
    loop,
    displayDarkPlayIcon,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapAccordion({ title, items, entryId }: AccordionFields & { entryId?: string }): AccordionProps {
  return {
    title,
    previewDetails: entryId ? { entryId } : undefined,
    items: items
      ? items
          .map(normalizeEntry)
          .filter(isDefined)
          .map(({ heading, content, sys }) => ({
            heading: heading,
            body: mapJsonRte(content),
            previewDetails: sys?.id ? { entryId: sys.id } : undefined,
          }))
      : [],
  }
}

function mapAssetLibrary({
  heading,
  body,
  assets,
  entryId,
}: AssetLibraryFields & { entryId?: string }): AssetLibraryProps {
  return {
    heading,
    body,
    previewDetails: entryId ? { entryId } : undefined,
    assets: assets
      ? assets
          .map(normalizeEntry)
          .filter(isDefined)
          .map(({ heading, body, file, sys }) => ({
            heading,
            body: body ?? '',
            file: mapFile(file),
            previewDetails: sys?.id ? { entryId: sys.id } : undefined,
          }))
          .filter((asset) => asset.file)
      : [],
  }
}

function mapFeature({ title, layout, items, entryId }: FeaturesFields & { entryId?: string }): FeaturesProps {
  return {
    title,
    previewDetails: entryId ? { entryId } : undefined,
    layout: layout.toLowerCase() as LayoutDirection,
    items: items.map(normalizeEntry).filter(isDefined).map(mapFeatureItem),
  }
}

function mapHero({ title, body, layout, video, image, entryId }: HeroFields & { entryId?: string }): HeroProps {
  const videoEntry = normalizeEntry(video)
  const mappedVideo = videoEntry ? mapVideo(videoEntry) : null
  return {
    title,
    body,
    previewDetails: entryId ? { entryId } : undefined,
    layout: layout.toLowerCase() as LayoutDirection,
    media: mappedVideo ?? mapImage(image),
  }
}

async function mapNewsListing(
  { heading, description, category, entryId }: NewsListingFields & { entryId?: string },
  locale: string,
): Promise<NewsListingProps> {
  const latestArticles = await getArticleListing(locale, 4, undefined, category?.fields?.key)
  return {
    heading,
    description,
    latestArticles,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapNewsletterSubscription({
  title,
  description,
  emailInputPlaceholder,
  primaryButtonText,
  successMessage,
  errorMessage,
  privacyPolicyText,
  privacyPolicyPageLink: link,
  entryId,
}: NewsletterSubscriptionFields & { entryId?: string }): NewsletterSubscriptionProps {
  const privacyPolicyPageLink = link && normalizeEntry(link)
  return {
    title,
    description,
    emailInputPlaceholder,
    primaryButtonText,
    successMessage,
    errorMessage,
    privacyPolicyText,
    privacyPolicyPageLink:
      privacyPolicyPageLink && mapCombinedLink(privacyPolicyPageLink, privacyPolicyPageLink.sys?.id),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapTeamProfiles({
  title,
  body,
  profiles,
  entryId,
}: TeamProfilesFields & { entryId?: string }): TeamProfilesProps {
  return {
    title,
    body,
    previewDetails: entryId ? { entryId } : undefined,
    profiles: profiles
      ? profiles
          .map(normalizeEntry)
          .filter(isDefined)
          .map(({ name, designation, bio, picture, link: referenceLink, sys }) => {
            const link = referenceLink && normalizeEntry(referenceLink)
            return {
              name,
              designation,
              bio,
              picture: mapImage(picture),
              link: link && mapCombinedLink(link, link.sys?.id),
              previewDetails: sys?.id ? { entryId: sys.id } : undefined,
            }
          })
      : [],
  }
}

async function mapInteractiveMap(
  { mapId, title, categories: categoriesRef, allLocationsLabel, entryId }: InteractiveMapFields & { entryId?: string },
  locale: string,
): Promise<InteractiveMapProps | undefined> {
  const categories = categoriesRef.map(normalizeEntry).map(mapCategory).filter(isDefined)
  if (categories?.length) {
    const locations = await getMapLocationsByCategory(categories, locale)
    if (locations.length) {
      return {
        mapId,
        title,
        allLocationsLabel,
        locations,
        previewDetails: entryId ? { entryId } : undefined,
      }
    }
  }
  return undefined
}

function mapGenericEmbedComponent({
  heading,
  url,
  entryId,
}: GenericEmbedComponentFields & { entryId?: string }): GenericEmbedComponentProps | undefined {
  if (!url) return

  return {
    heading,
    url,
    previewDetails: entryId ? { entryId } : undefined,
  }
}
