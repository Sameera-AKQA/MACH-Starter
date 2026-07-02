import dynamic from 'next/dynamic'

import { PageComponent, PageComponentType } from '@repo/core/types'

const Hero = dynamic(() => import('@repo/ui/components/organisms/hero/Hero'))
const Features = dynamic(() => import('@repo/ui/components/organisms/features/Features'))
const AssetLibrary = dynamic(() => import('@repo/ui/components/organisms/asset-library/AssetLibrary'))
const TeamProfiles = dynamic(() => import('@repo/ui/components/organisms/team-profiles/TeamProfiles'))
const RelatedContent = dynamic(() => import('@repo/ui/components/organisms/related-content/RelatedContent'))
const SingleImage = dynamic(() => import('@repo/ui/components/molecules/single-image/SingleImage'))
const ImageCarousel = dynamic(() => import('@repo/ui/components/organisms/image-carousel/ImageCarousel'))
const SingleVideo = dynamic(() => import('@repo/ui/components/molecules/single-video/SingleVideo'))
const VideoCarousel = dynamic(() => import('@repo/ui/components/organisms/video-carousel/VideoCarousel'))
const RichTextSection = dynamic(() => import('@repo/ui/components/organisms/rich-text-section/RichTextSection'))
const Accordion = dynamic(() => import('@repo/ui/components/organisms/accordion/Accordion'))
const InteractiveMap = dynamic(() => import('@repo/ui/components/organisms/interactive-map/InteractiveMap'))
const Banner = dynamic(() => import('@repo/ui/components/molecules/banner/Banner'))
const NewsListing = dynamic(() => import('@repo/ui/components/molecules/news-listing/NewsListing'))
const NewsletterSubscription = dynamic(
  () => import('@repo/ui/components/organisms/newsletter-subscription/NewsletterSubscription'),
)
const GenericEmbedComponent = dynamic(
  () => import('@repo/ui/components/organisms/generic-embed-component/GenericEmbedComponent'),
)

interface DynamicProps {
  isFirstSet?: boolean
  components: PageComponent[]
}

export default function Dynamic({ components, isFirstSet: isFirstSet = true }: DynamicProps): JSX.Element {
  const firstComponentIndex = components.findIndex((component) => !(PageComponentType.banner in component))
  return (
    <>
      {components.map((component, index) => {
        const key = `dynamic-${index}`
        const isFirstComponent = isFirstSet && index === firstComponentIndex
        if (PageComponentType.hero in component) {
          return <Hero key={key} isFirstComponent={isFirstComponent} {...component.hero} />
        }
        if (PageComponentType.features in component) {
          return <Features key={key} isFirstComponent={isFirstComponent} {...component.features} />
        }

        if (PageComponentType.assetLibrary in component) {
          return <AssetLibrary key={key} isFirstComponent={isFirstComponent} {...component.assetLibrary} />
        }
        if (PageComponentType.teamProfiles in component) {
          return <TeamProfiles key={key} isFirstComponent={isFirstComponent} {...component.teamProfiles} />
        }
        if (PageComponentType.relatedContent in component) {
          return <RelatedContent key={key} isFirstComponent={isFirstComponent} {...component.relatedContent} />
        }
        if (PageComponentType.singleImage in component) {
          return <SingleImage key={key} isFirstComponent={isFirstComponent} {...component.singleImage} />
        }
        if (PageComponentType.imageCarousel in component) {
          return <ImageCarousel key={key} isFirstComponent={isFirstComponent} {...component.imageCarousel} />
        }
        if (PageComponentType.singleVideo in component) {
          return <SingleVideo key={key} isFirstComponent={isFirstComponent} {...component.singleVideo} />
        }
        if (PageComponentType.videoCarousel in component) {
          return <VideoCarousel key={key} isFirstComponent={isFirstComponent} {...component.videoCarousel} />
        }
        if (PageComponentType.richTextSection in component) {
          return <RichTextSection key={key} isFirstComponent={isFirstComponent} {...component.richTextSection} />
        }
        if (PageComponentType.accordion in component) {
          return <Accordion key={key} isFirstComponent={isFirstComponent} {...component.accordion} />
        }
        if (PageComponentType.interactiveMap in component) {
          return <InteractiveMap key={key} isFirstComponent={isFirstComponent} {...component.interactiveMap} />
        }
        if (PageComponentType.banner in component) {
          return <Banner key={key} {...component.banner} />
        }
        if (PageComponentType.newsListing in component) {
          return <NewsListing key={key} isFirstComponent={isFirstComponent} {...component.newsListing} />
        }
        if (PageComponentType.newsletterSubscription in component) {
          return (
            <NewsletterSubscription
              key={key}
              isFirstComponent={isFirstComponent}
              {...component.newsletterSubscription}
            />
          )
        }
        if (PageComponentType.genericEmbedComponent in component) {
          return (
            <GenericEmbedComponent key={key} isFirstComponent={isFirstComponent} {...component.genericEmbedComponent} />
          )
        }
        return null
      })}
    </>
  )
}
