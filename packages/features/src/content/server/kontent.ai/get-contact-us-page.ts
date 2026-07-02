import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'

import { CONTACT_US_PAGE_SLUG } from '@repo/core/config/slugs'
import { GetContactUsPage, GetPageForIndexing, IndexDocument } from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'

import { getIndexingBasicFields } from '../common/utils'
import { mapComponents } from './mappings/components'
import { mapContactDetails, mapEnquiryForm, mapSeo } from './mappings/general'
import { getEntry } from './sdk'
import {
  CustomLinkedItem,
  ComponentItem,
  SeoFields,
  ContactDetailsFields,
  EnquiryFormFields,
} from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { forLocales } from './utils'

interface ContactUsPageFields extends SeoFields, IContentItemElements {
  title: Elements.TextElement
  components: CustomLinkedItem<ComponentItem>
  enquiryForm: CustomLinkedItem<EnquiryFormFields>
  contactDetails: CustomLinkedItem<ContactDetailsFields>
}

export const getContactUsPage: GetContactUsPage = async (locale, locales, draftMode = false) => {
  const contactUsFields = await getEntry<ContactUsPageFields>(
    PageContentType.contactUsPage,
    (query) => query.languageParameter(locale),
    draftMode,
  )

  if (!contactUsFields) {
    return
  }

  const {
    system: { id },
    title: { value: title },
    seoTitle,
    seoDescription,
    seoKeywords,
    seoImage,
    seoNoIndex,
    components: rawComponents = [],
    enquiryForm,
    contactDetails,
  } = contactUsFields

  const enquiryFormElements = enquiryForm?.value?.[0]?.elements
  if (!enquiryFormElements) return

  // The contact-us page slug is a constant (CONTACT_US_PAGE_SLUG) rather than a CMS field, so
  // alternates are built directly from the configured locales — matching the Contentful and
  // Contentstack adapters and avoiding a CMS query for a `slug` element that doesn't exist on
  // this content type.
  const alternates = locales?.map((l) => ({ slug: CONTACT_US_PAGE_SLUG, locale: l })) ?? []

  const enquiryFormItem = enquiryForm?.value?.[0]
  const contactDetailsItem = contactDetails?.value?.[0]

  return {
    id,
    title,
    locale,
    slug: CONTACT_US_PAGE_SLUG,
    alternates,
    seo: mapSeo({ seoTitle, seoDescription, seoKeywords, seoImage, seoNoIndex }),
    previewDetails: { entryId: id },
    enquiryForm: mapEnquiryForm(enquiryFormElements, enquiryFormItem?.system.id),
    components: await mapComponents(rawComponents as Camelize<ComponentItem>[], locale, draftMode),
    contactDetails: contactDetailsItem
      ? mapContactDetails(contactDetailsItem.elements, contactDetailsItem.system.id)
      : undefined,
  }
}

export const getContactUsPageForIndexing: GetPageForIndexing = async (locales) => {
  return forLocales(locales, async (locale) => {
    const page = await getContactUsPage(locale, locales)
    if (!page || page.seo.noIndex) return {} as IndexDocument

    return getIndexingBasicFields(page)
  })
}
