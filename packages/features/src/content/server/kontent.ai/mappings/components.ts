import { IS_PRODUCTION } from '@repo/core/config/environment'
import {
  AccordionProps,
  AssetLibraryProps,
  AspectRatio,
  BannerProps,
  FeaturesProps,
  GenericEmbedComponentProps,
  HeroProps,
  ImageAlignment,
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
  RelatedContentProps,
} from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'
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
import { mapBooleanField, mapCategory, mapCombinedLink, mapFeatureItem, mapFile, mapImage } from './general'
import { mapJsonRte } from './json-rte'

type ComponentWithEntryId<T> = Camelize<T> & { entryId?: string }

export async function mapComponents(
  components: Camelize<ComponentItem>[] | undefined,
  locale: string,
  draftMode: boolean = false,
): Promise<PageComponent[]> {
  const results = await Promise.all(
    components?.map(async (component) => {
      switch (component.componentName) {
        case PageComponentType.banner: {
          return { [PageComponentType.banner]: mapBanner(component as ComponentWithEntryId<BannerFields>) }
        }
        case PageComponentType.singleImage: {
          return {
            [PageComponentType.singleImage]: mapSingleImage(component as ComponentWithEntryId<SingleImageFields>),
          }
        }
        case PageComponentType.features: {
          return { [PageComponentType.features]: mapFeature(component as ComponentWithEntryId<FeaturesFields>) }
        }
        case PageComponentType.richTextSection: {
          return {
            [PageComponentType.richTextSection]: mapRichTextSection(
              component as ComponentWithEntryId<RichTextSectionFields>,
            ),
          }
        }
        case PageComponentType.richText: {
          return {
            [PageComponentType.richTextSection]: mapRichText(component as ComponentWithEntryId<RichTextFields>),
          }
        }
        case PageComponentType.imageCarousel: {
          return {
            [PageComponentType.imageCarousel]: mapImageCarousel(component as ComponentWithEntryId<ImageCarouselFields>),
          }
        }
        case PageComponentType.singleVideo: {
          return {
            [PageComponentType.singleVideo]: mapSingleVideo(component as ComponentWithEntryId<SingleVideoFields>),
          }
        }
        case PageComponentType.videoCarousel: {
          return {
            [PageComponentType.videoCarousel]: mapVideoCarousel(component as ComponentWithEntryId<VideoCarouselFields>),
          }
        }
        case PageComponentType.accordion: {
          return { [PageComponentType.accordion]: mapAccordion(component as ComponentWithEntryId<AccordionFields>) }
        }
        case PageComponentType.assetLibrary: {
          return {
            [PageComponentType.assetLibrary]: mapAssetLibrary(component as ComponentWithEntryId<AssetLibraryFields>),
          }
        }
        case PageComponentType.hero: {
          return { [PageComponentType.hero]: mapHero(component as ComponentWithEntryId<HeroFields>) }
        }
        case PageComponentType.newsListing: {
          return {
            [PageComponentType.newsListing]: await mapNewsListing(
              component as ComponentWithEntryId<NewsListingFields>,
              locale,
              draftMode,
            ),
          }
        }
        case PageComponentType.relatedContent: {
          const relatedContent = mapRelatedContent(component as ComponentWithEntryId<RelatedContentFields>)
          return relatedContent ? { [PageComponentType.relatedContent]: relatedContent } : undefined
        }
        case PageComponentType.newsletterSubscription: {
          return {
            [PageComponentType.newsletterSubscription]: mapNewsletterSubscription(
              component as ComponentWithEntryId<NewsletterSubscriptionFields>,
            ),
          }
        }
        case PageComponentType.teamProfiles: {
          return {
            [PageComponentType.teamProfiles]: mapTeamProfiles(component as ComponentWithEntryId<TeamProfilesFields>),
          }
        }
        case PageComponentType.interactiveMap: {
          const interactiveMap = await mapInteractiveMap(
            component as ComponentWithEntryId<InteractiveMapFields>,
            locale,
            draftMode,
          )
          return interactiveMap ? { [PageComponentType.interactiveMap]: interactiveMap } : undefined
        }
        case PageComponentType.genericEmbedComponent: {
          const embedComponent = mapGenericEmbedComponent(
            component as ComponentWithEntryId<GenericEmbedComponentFields>,
          )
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

function mapBanner({ type, body, entryId }: ComponentWithEntryId<BannerFields>): BannerProps {
  return {
    type: (type?.value?.[0]?.name.toLowerCase() as MessageStatusType) || 'info',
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
}: ComponentWithEntryId<SingleImageFields>): SingleImageProps {
  return {
    image: image && mapImage(image.value[0]),
    withCaption: mapBooleanField(withCaption),
    caption: caption && caption.value,
    aspectRatio: (aspectRatio?.value[0].name.toLowerCase() as AspectRatio) || 'original',
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapFeature({ title, layout, items, entryId }: ComponentWithEntryId<FeaturesFields>): FeaturesProps {
  return {
    title: title.value,
    layout: layout.value[0].name.toLowerCase() as LayoutDirection,
    items: items.value.map((item) => mapFeatureItem(item)),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapRichText({ content, entryId }: ComponentWithEntryId<RichTextFields>): RichTextSectionProps {
  return { node: mapJsonRte(content), previewDetails: entryId ? { entryId } : undefined }
}

function mapRichTextSection({
  content,
  image,
  imageCaption,
  imageAlignment,
  imageAspectRatio,
  hideImageOnMobile,
  entryId,
}: ComponentWithEntryId<RichTextSectionFields>): RichTextSectionProps {
  return {
    node: mapJsonRte(content),
    image: image && mapImage(image.value[0]),
    imageCaption: imageCaption?.value,
    imageAlignment: imageAlignment?.value[0]?.name.toLowerCase() as ImageAlignment,
    imageAspectRatio: imageAspectRatio?.value[0]?.name.toLowerCase() as AspectRatio,
    hideImageOnMobile: hideImageOnMobile && mapBooleanField(hideImageOnMobile),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapImageCarousel({
  items,
  withCaption,
  aspectRatio,
  entryId,
}: ComponentWithEntryId<ImageCarouselFields>): ImageCarouselProps {
  return {
    items: items.value
      .map((item) => {
        const { caption, image } = item.elements
        return {
          image: mapImage(image.value[0]),
          caption: caption?.value ?? '',
          previewDetails: item.system.id ? { entryId: item.system.id } : undefined,
        }
      })
      .filter(isTruthy),
    withCaption: mapBooleanField(withCaption),
    aspectRatio: aspectRatio?.value[0]?.name.toLowerCase() as AspectRatio,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapSingleVideo({ entryId, ...video }: ComponentWithEntryId<SingleVideoFields>): SingleVideoProps {
  return {
    video: mapVideo(video),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapVideoCarousel({ videos, entryId }: ComponentWithEntryId<VideoCarouselFields>): VideoCarouselProps {
  return {
    videos: videos.value
      .map((video) => {
        return mapVideo(video.elements, video.system.id)
      })
      .filter(isTruthy),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapVideo(
  { videoUrl, thumbnail, autoplay, loop, displayDarkPlayIcon }: Camelize<SingleVideoFields>,
  entryId?: string,
): VideoData | undefined {
  if (!videoUrl?.value) return undefined
  return {
    videoUrl: videoUrl.value,
    thumbnail: thumbnail && mapImage(thumbnail.value[0]),
    autoPlay: autoplay && mapBooleanField(autoplay),
    loop: loop && mapBooleanField(loop),
    displayDarkPlayIcon: displayDarkPlayIcon && mapBooleanField(displayDarkPlayIcon),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapAccordion({ title, items, entryId }: ComponentWithEntryId<AccordionFields>): AccordionProps {
  return {
    title: title?.value,
    previewDetails: entryId ? { entryId } : undefined,
    items:
      items.value?.map(({ elements, system }) => ({
        heading: elements.heading.value,
        body: mapJsonRte(elements.content),
        previewDetails: system.id ? { entryId: system.id } : undefined,
      })) ?? [],
  }
}

function mapAssetLibrary({
  heading,
  body,
  assets,
  entryId,
}: ComponentWithEntryId<AssetLibraryFields>): AssetLibraryProps {
  return {
    heading: heading.value,
    body: body?.value,
    previewDetails: entryId ? { entryId } : undefined,
    assets: assets.value
      .map(({ elements, system }) => ({
        heading: elements.heading.value,
        body: elements.body?.value ?? '',
        file: elements.file && mapFile(elements.file.value[0]),
        previewDetails: system.id ? { entryId: system.id } : undefined,
      }))
      .filter((asset) => asset.file),
  }
}

function mapHero({ title, body, layout, video, image, entryId }: ComponentWithEntryId<HeroFields>): HeroProps {
  const mappedVideo = video?.value[0] ? mapVideo(video.value[0].elements, video.value[0].system.id) : null
  return {
    title: title.value,
    body: body.value,
    layout: layout.value[0].name.toLowerCase() as LayoutDirection,
    media: mappedVideo ?? (image && mapImage(image.value[0])),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

async function mapNewsListing(
  { heading, description, category, entryId }: ComponentWithEntryId<NewsListingFields>,
  locale: string,
  draftMode: boolean,
): Promise<NewsListingProps> {
  const latestArticles = await getArticleListing(
    locale,
    4,
    undefined,
    category?.value?.[0]?.elements?.key?.value,
    draftMode,
  )

  return {
    heading: heading.value,
    description: description?.value,
    latestArticles,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

export function mapRelatedContent({
  title,
  items,
  entryId,
}: ComponentWithEntryId<RelatedContentFields>): RelatedContentProps | undefined {
  if (!items?.value?.length) return undefined
  return {
    title: title.value,
    previewDetails: entryId ? { entryId } : undefined,
    items: items.value.map((item) => mapFeatureItem(item)),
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
  privacyPolicyPageLink,
  entryId,
}: ComponentWithEntryId<NewsletterSubscriptionFields>): NewsletterSubscriptionProps {
  return {
    title: title.value,
    description: description.value,
    emailInputPlaceholder: emailInputPlaceholder.value,
    primaryButtonText: primaryButtonText.value,
    successMessage: successMessage.value,
    errorMessage: errorMessage.value,
    privacyPolicyText: privacyPolicyText?.value,
    privacyPolicyPageLink:
      privacyPolicyPageLink &&
      mapCombinedLink(privacyPolicyPageLink.value[0].elements, privacyPolicyPageLink.value[0].system.id),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapTeamProfiles({
  title,
  body,
  profiles,
  entryId,
}: ComponentWithEntryId<TeamProfilesFields>): TeamProfilesProps {
  return {
    title: title.value,
    body: body.value,
    previewDetails: entryId ? { entryId } : undefined,
    profiles: profiles.value.map(({ elements, system }) => {
      const { name, designation, bio, picture, link } = elements
      return {
        name: name.value,
        designation: designation?.value,
        bio: bio.value,
        picture: picture && mapImage(picture.value[0]),
        link: link && mapCombinedLink(link.value[0].elements, link.value[0].system.id),
        previewDetails: system.id ? { entryId: system.id } : undefined,
      }
    }),
  }
}

async function mapInteractiveMap(
  { mapId, title, categories: categoriesRef, allLocationsLabel, entryId }: ComponentWithEntryId<InteractiveMapFields>,
  locale: string,
  draftMode: boolean,
): Promise<InteractiveMapProps | undefined> {
  if (!categoriesRef?.value?.length) return undefined

  const categories = categoriesRef.value.map((category) => mapCategory(category))
  const locations = await getMapLocationsByCategory(categories, locale, draftMode)

  return {
    mapId: mapId?.value,
    title: title.value,
    allLocationsLabel: allLocationsLabel?.value,
    locations,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

function mapGenericEmbedComponent({
  heading,
  url,
  entryId,
}: ComponentWithEntryId<GenericEmbedComponentFields>): GenericEmbedComponentProps | undefined {
  if (!url?.value) return undefined

  return {
    heading: heading.value,
    url: url.value,
    previewDetails: entryId ? { entryId } : undefined,
  }
}
