import {
  AccordionProps,
  AspectRatio,
  AssetLibraryProps,
  BannerProps,
  ContactDetailsProps,
  ContentstackEditTags,
  EnquiryFormData,
  EnquiryFormProps,
  FeaturesProps,
  GenericEmbedComponentProps,
  HeroProps,
  ImageAlignment,
  ImageCarouselProps,
  InteractiveMapProps,
  LayoutDirection,
  LinkData,
  NewsListingProps,
  PageComponent,
  PageComponentType,
  RelatedContentProps,
  RichTextSectionProps,
  SingleImageProps,
  SingleVideoProps,
  TeamProfilesProps,
  VideoCarouselProps,
  VideoData,
} from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { getArticleListing } from '../get-article-listing'
import { getMapLocationsByCategory } from '../get-map-locations-by-category'
import { extractEditTags } from '../preview-tags'
import { createPreviewStack } from '../sdk'
import {
  AccordionFields,
  AssetLibraryFields,
  BannerFields,
  CombinedLinkFields,
  ComponentFields,
  ContactDetailsFields,
  EnquiryFormFields,
  EnquiryFormFormFields,
  FeaturesFields,
  GenericEmbedComponentFields,
  HeroFields,
  ImageCarouselFields,
  InteractiveMapFields,
  NewsListingFields,
  RelatedContentFields,
  RichTextFields,
  RichTextSectionFields,
  SingleImageFields,
  SingleVideoFields,
  TeamProfilesFields,
  VideoCarouselFields,
  VideoFields,
} from '../types/global-fields'
import { mapCategory, mapFile, mapFormField, mapImage, mapInternalLink, mapSocialLinks } from './general'
import { mapJsonRte } from './json-rte'

type FieldsWithEditTags = { $?: ContentstackEditTags['$'] }

export async function mapComponents(
  components: Camelize<ComponentFields>[] | undefined,
  locale: string,
  stack?: ReturnType<typeof createPreviewStack>,
): Promise<PageComponent[]> {
  const results = await Promise.all(
    components?.map(async (component) => {
      if (PageComponentType.hero in component) {
        return { hero: mapHero(component[PageComponentType.hero]) }
      }
      if (PageComponentType.features in component) {
        return { features: mapFeature(component[PageComponentType.features]) }
      }
      if (PageComponentType.assetLibrary in component) {
        return { assetLibrary: mapAssetLibrary(component[PageComponentType.assetLibrary]) }
      }
      if (PageComponentType.teamProfiles in component) {
        return { teamProfiles: mapTeamProfiles(component[PageComponentType.teamProfiles]) }
      }
      if (PageComponentType.relatedContent in component) {
        return { relatedContent: mapRelatedContent(component[PageComponentType.relatedContent]) }
      }
      if (PageComponentType.singleImage in component) {
        return { singleImage: mapSingleImage(component[PageComponentType.singleImage]) }
      }
      if (PageComponentType.imageCarousel in component) {
        return { imageCarousel: mapImageCarousel(component[PageComponentType.imageCarousel]) }
      }
      if (PageComponentType.singleVideo in component) {
        return { singleVideo: mapSingleVideo(component[PageComponentType.singleVideo]) }
      }
      if (PageComponentType.videoCarousel in component) {
        return { videoCarousel: mapVideoCarousel(component[PageComponentType.videoCarousel]) }
      }
      if (PageComponentType.richText in component) {
        return { richTextSection: mapRichText(component[PageComponentType.richText]) }
      }
      if (PageComponentType.richTextSection in component) {
        return { richTextSection: mapRichTextSection(component[PageComponentType.richTextSection]) }
      }
      if (PageComponentType.accordion in component) {
        return { accordion: mapAccordion(component[PageComponentType.accordion]) }
      }
      if (PageComponentType.interactiveMap in component) {
        const interactiveMap = await mapInteractiveMap(component[PageComponentType.interactiveMap], locale)
        return interactiveMap ? { interactiveMap } : undefined
      }
      if (PageComponentType.banner in component) {
        return { banner: mapBanner(component[PageComponentType.banner]) }
      }
      if (PageComponentType.newsListing in component) {
        return {
          newsListing: await mapNewsListing(component[PageComponentType.newsListing], locale, stack),
        }
      }
      if (PageComponentType.genericEmbedComponent in component) {
        return {
          genericEmbedComponent: mapGenericEmbedComponent(component[PageComponentType.genericEmbedComponent]),
        }
      }
    }) ?? [],
  )

  return results.filter(isDefined)
}

function mapBanner({ type, body, $ }: Camelize<BannerFields> & FieldsWithEditTags): BannerProps {
  return {
    type: type,
    body: mapJsonRte(body),
    previewDetails: extractEditTags({ $ }),
  }
}

export function mapContactDetails(
  contactDetails: (Camelize<ContactDetailsFields> & FieldsWithEditTags) | undefined | null,
): ContactDetailsProps | undefined {
  if (!contactDetails) return undefined
  const { socialHeading, socialLinks, addressHeading, address, email, $ } = contactDetails
  return {
    socialHeading,
    socialItems: socialLinks ? mapSocialLinks(socialLinks) : [],
    addressHeading,
    address,
    email,
    previewDetails: extractEditTags({ $ }),
  }
}

export function mapEnquiryForm({
  title,
  description,
  formData,
  $,
}: Camelize<EnquiryFormFormFields> & FieldsWithEditTags): EnquiryFormProps {
  return {
    title,
    description,
    previewDetails: extractEditTags({ $ }),
    formData: mapFormData(formData) as EnquiryFormData,
  }
}

function mapFormData({
  nameField,
  emailField,
  messageField,
  primaryButtonText,
  successMessage,
  errorMessage,
  $,
}: Camelize<EnquiryFormFields> & FieldsWithEditTags): Partial<EnquiryFormData> {
  return {
    nameField: mapFormField(nameField),
    emailField: mapFormField(emailField),
    messageField: mapFormField(messageField),
    primaryButtonText: primaryButtonText,
    successMessage: successMessage,
    errorMessage: errorMessage,
    previewDetails: extractEditTags({ $ }),
  }
}

function mapAssetLibrary({
  heading,
  body,
  assets,
  $,
}: Camelize<AssetLibraryFields> & FieldsWithEditTags): AssetLibraryProps {
  return {
    heading: heading,
    body: body,
    previewDetails: extractEditTags({ $ }),
    assets: assets
      ? assets
          .map((item) => {
            const {
              heading,
              body,
              file,
              $: itemEditTags,
            } = item as Camelize<(typeof assets)[number]> & FieldsWithEditTags
            if (!file) return undefined
            return {
              heading: heading,
              body: body,
              file: mapFile(file),
              previewDetails: extractEditTags({ $: itemEditTags }),
            }
          })
          .filter(isDefined)
      : [],
  }
}

function mapAccordion({ title, items, $ }: Camelize<AccordionFields> & FieldsWithEditTags): AccordionProps {
  return {
    title: title,
    previewDetails: extractEditTags({ $ }),
    items: items
      ? items.map((item) => {
          const { heading, content, $: itemEditTags } = item as Camelize<(typeof items)[number]> & FieldsWithEditTags
          return {
            heading: heading,
            body: mapJsonRte(content),
            previewDetails: extractEditTags({ $: itemEditTags }),
          }
        })
      : [],
  }
}

function mapAspectRatio(aspectRatio: string) {
  return aspectRatio.toLowerCase() as AspectRatio
}

function mapImageAlignment(alignment: 'Left' | 'Right') {
  return alignment.toLowerCase() as ImageAlignment
}

function mapRichText({ content, $ }: Camelize<RichTextFields> & FieldsWithEditTags): RichTextSectionProps {
  return { node: mapJsonRte(content), previewDetails: extractEditTags({ $ }) }
}

function mapRichTextSection({
  content,
  image,
  imageCaption,
  imageAlignment,
  imageAspectRatio,
  hideImageOnMobile,
  $,
}: Camelize<RichTextSectionFields> & FieldsWithEditTags): RichTextSectionProps {
  return {
    node: mapJsonRte(content),
    image: mapImage(image),
    imageCaption,
    imageAlignment: imageAlignment ? mapImageAlignment(imageAlignment) : undefined,
    imageAspectRatio: imageAspectRatio ? mapAspectRatio(imageAspectRatio) : undefined,
    hideImageOnMobile: hideImageOnMobile,
    previewDetails: extractEditTags({ $ }),
  }
}

function mapTeamProfiles({
  title,
  body,
  profiles,
  $,
}: Camelize<TeamProfilesFields> & FieldsWithEditTags): TeamProfilesProps {
  return {
    title: title,
    body: body,
    previewDetails: extractEditTags({ $ }),
    profiles: profiles
      ? profiles.map((profile) => {
          const {
            name,
            designation,
            bio,
            picture,
            link,
            $: itemEditTags,
          } = profile as Camelize<(typeof profiles)[number]> & FieldsWithEditTags
          return {
            name: name,
            designation: designation,
            bio: bio,
            picture: mapImage(picture),
            link: link && mapCombinedLink(link),
            previewDetails: extractEditTags({ $: itemEditTags }),
          }
        })
      : [],
  }
}

function mapHero({ title, body, layout, video, image, $ }: Camelize<HeroFields> & FieldsWithEditTags): HeroProps {
  return {
    title: title,
    body: body,
    layout: (layout?.toLowerCase() as LayoutDirection) || 'stacked',
    media: video ? mapVideo({ thumbnail: image, ...video }) : mapImage(image),
    previewDetails: extractEditTags({ $ }),
  }
}

function mapFeature({ title, layout, items, $ }: Camelize<FeaturesFields> & FieldsWithEditTags): FeaturesProps {
  return {
    title,
    layout: layout.toLowerCase() as LayoutDirection,
    previewDetails: extractEditTags({ $ }),
    items: items
      ? items.map((item) => {
          const {
            title,
            body,
            image,
            link,
            logos,
            $: itemEditTags,
          } = item as Camelize<(typeof items)[number]> & FieldsWithEditTags
          return {
            title,
            body,
            image: mapImage(image),
            link: mapCombinedLink(link),
            logos: logos ? logos.map((logo) => mapImage(logo)) : [],
            previewDetails: extractEditTags({ $: itemEditTags }),
          }
        })
      : [],
  }
}

export function mapRelatedContent({
  title,
  items,
  $,
}: Camelize<RelatedContentFields> & FieldsWithEditTags): RelatedContentProps {
  return {
    title,
    previewDetails: extractEditTags({ $ }),
    items: items
      ? items.map((item) => {
          const {
            title,
            body,
            image,
            link,
            $: itemEditTags,
          } = item as Camelize<(typeof items)[number]> & FieldsWithEditTags
          return {
            title,
            body,
            image: mapImage(image),
            link: mapCombinedLink(link),
            previewDetails: extractEditTags({ $: itemEditTags }),
          }
        })
      : [],
  }
}

function mapCombinedLink(link: Camelize<CombinedLinkFields> & FieldsWithEditTags): LinkData | undefined {
  let { title = '' } = link
  const previewDetails = extractEditTags(link)
  if (link.internal[0]?.url) {
    return {
      ...mapInternalLink({ title, reference: link.internal }),
      previewDetails,
    }
  } else if (link.external.href) {
    title = title || link.external.title
    return {
      title,
      href: link.external.href,
      previewDetails,
    }
  } else if (link.file) {
    return {
      title: title || link.file.title,
      href: link.file.url,
      previewDetails,
    }
  }
}

function mapVideo({
  videoUrl,
  thumbnail,
  autoplay,
  loop,
  displayDarkPlayIcon,
}: Camelize<VideoFields>): VideoData | undefined {
  if (!videoUrl) return undefined
  return {
    videoUrl,
    thumbnail: mapImage(thumbnail),
    autoPlay: autoplay,
    loop,
    displayDarkPlayIcon,
  }
}

function mapSingleImage({
  image,
  withCaption,
  caption,
  aspectRatio,
  $,
}: Camelize<SingleImageFields> & FieldsWithEditTags): SingleImageProps {
  return {
    image: mapImage(image),
    withCaption,
    caption,
    aspectRatio: aspectRatio ? mapAspectRatio(aspectRatio) : undefined,
    previewDetails: extractEditTags({ $ }),
  }
}

function mapImageCarousel({
  items,
  withCaption,
  aspectRatio,
  $,
}: Camelize<ImageCarouselFields> & FieldsWithEditTags): ImageCarouselProps {
  return {
    items: items
      ? items.map((item) => {
          const { image, caption, $: itemEditTags } = item as Camelize<(typeof items)[number]> & FieldsWithEditTags
          return {
            image: mapImage(image),
            caption,
            previewDetails: extractEditTags({ $: itemEditTags }),
          }
        })
      : [],
    withCaption,
    aspectRatio: aspectRatio ? mapAspectRatio(aspectRatio) : undefined,
    previewDetails: extractEditTags({ $ }),
  }
}

function mapSingleVideo({ video, $ }: Camelize<SingleVideoFields> & FieldsWithEditTags): SingleVideoProps {
  return {
    video: mapVideo({ ...video }),
    previewDetails: extractEditTags({ $ }),
  }
}

function mapVideoCarousel({ videos, $ }: Camelize<VideoCarouselFields> & FieldsWithEditTags): VideoCarouselProps {
  return {
    videos: videos ? videos.map((video) => mapVideo({ ...video })).filter(isDefined) : [],
    previewDetails: extractEditTags({ $ }),
  }
}

async function mapInteractiveMap(
  source: Camelize<InteractiveMapFields> & FieldsWithEditTags,
  locale: string,
): Promise<InteractiveMapProps | undefined> {
  const categories = source.categories.map((category) => mapCategory(category)).filter(isDefined)
  if (categories?.length) {
    const locations = await getMapLocationsByCategory(categories, locale)
    if (locations.length) {
      return {
        mapId: source.mapId,
        title: source.title,
        allLocationsLabel: source.allLocationsLabel,
        locations,
        previewDetails: extractEditTags({ $: source.$ }),
      }
    }
  }
  return undefined
}

async function mapNewsListing(
  { heading, description, category, $ }: Camelize<NewsListingFields> & FieldsWithEditTags,
  locale: string,
  stack?: ReturnType<typeof createPreviewStack>,
): Promise<NewsListingProps> {
  const latestArticles = await getArticleListing(locale, 4, undefined, category[0]?.key, stack)
  return {
    heading,
    description,
    previewDetails: extractEditTags({ $ }),
    latestArticles,
  }
}

function mapGenericEmbedComponent({
  heading,
  url,
  $,
}: Camelize<GenericEmbedComponentFields> & FieldsWithEditTags): GenericEmbedComponentProps {
  return {
    heading,
    url: url?.href ?? '',
    previewDetails: extractEditTags({ $ }),
  }
}
