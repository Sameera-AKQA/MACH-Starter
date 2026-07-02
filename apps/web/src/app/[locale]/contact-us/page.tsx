import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { LOCALES } from '@repo/core/config/locales'
import { stripUndefined } from '@repo/core/utils/general'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import ContactDetails from '@repo/ui/components/organisms/contact-details/ContactDetails'
import ContactUsFormSection from '@repo/ui/components/organisms/form/ContactUsFormSection'
import ThreeColumnLayout from '@repo/ui/components/templates/layout/ThreeColumnLayout'
import Dynamic from '@repo/ui/components/utils/composites/Dynamic'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

import { contentAdapter } from '@app/lib/config/content'
import { locales } from '@app/lib/i18n/routing'

interface ContactUsPageProps {
  params: Promise<{ locale: string }>
  searchParams?: Promise<{ live_preview?: string; [key: string]: string | undefined }>
}

export function generateStaticParams(): { locale: string }[] {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params, searchParams }: ContactUsPageProps): Promise<Metadata> {
  const { locale } = await params
  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash
  const page = await contentAdapter.getContactUsPage(locale, LOCALES, isPreview, previewHash)

  if (!page) {
    return { title: 'Contact Us' }
  }

  return {
    title: page.seo.title || page.title,
    description: page.seo.description,
    keywords: page.seo.keywords,
    openGraph: {
      title: page.seo.title || page.title,
      description: page.seo.description,
      type: 'website',
    },
  }
}

export default async function ContactUsPage({ params, searchParams }: ContactUsPageProps): Promise<JSX.Element> {
  const { locale } = await params

  setRequestLocale(locale)

  const { isEnabled: draftModeEnabled } = await draftMode()
  const { live_preview: previewHash } = (await searchParams) ?? {}
  const isPreview = draftModeEnabled || !!previewHash

  const page = await contentAdapter.getContactUsPage(locale, LOCALES, isPreview, previewHash)

  if (!page) {
    notFound()
  }

  const { title, components, enquiryForm, contactDetails, previewDetails } = stripUndefined(page)

  const rightContent = contactDetails && <ContactDetails {...contactDetails} />
  const topContent = title && (
    <Heading as="h1" size="5xl" className="mb-12" {...getPreviewEditTags(previewDetails, 'title')}>
      {title}
    </Heading>
  )

  return (
    <>
      <ThreeColumnLayout rightContent={rightContent} topContent={topContent}>
        <ContactUsFormSection
          title={enquiryForm.title}
          description={enquiryForm.description}
          formData={enquiryForm.formData}
          previewDetails={enquiryForm.previewDetails}
        />
      </ThreeColumnLayout>

      {components && components.length > 0 && (
        <ThreeColumnLayout>
          <Dynamic components={components} />
        </ThreeColumnLayout>
      )}
    </>
  )
}
