import { CONTACT_US_PAGE_SLUG } from '@repo/core/config/slugs'
import { GetContactUsPage, GetPageForIndexing, IndexDocument } from '@repo/core/types'

import { getIndexingBasicFields } from '../common/utils'
import { mapComponents } from './mappings/components'
import { mapContactDetails, mapEnquiryForm, mapSeo } from './mappings/general'
import { getEntry } from './sdk'
import {
  ComponentItem,
  ContactDetailsFields,
  EnquiryFormFields,
  Reference,
  SeoFields,
} from './types/component-content-type'
import { PageContentType } from './types/content-types'
import { forLocales, normalizeEntry } from './utils'

type ContactUsPageFields = {
  title: string
  seo: Reference<SeoFields>
  enquiryForm: Reference<EnquiryFormFields>
  components: ComponentItem[]
  contactDetails?: Reference<ContactDetailsFields>
}

export const getContactUsPage: GetContactUsPage = async (locale, locales, draftMode?: boolean) => {
  const entry = await getEntry<ContactUsPageFields>(PageContentType.contactUsPage, { locale }, draftMode)
  if (!entry) return

  const {
    sys: { id },
    title,
    seo: referenceSeo,
    enquiryForm: referenceEnquiryForm,
    components,
    contactDetails: referenceContactDetails,
  } = entry

  const alternates = locales.map((l) => ({ slug: CONTACT_US_PAGE_SLUG, locale: l }))
  const contactDetails = referenceContactDetails && normalizeEntry(referenceContactDetails)
  const enquiryForm = referenceEnquiryForm && normalizeEntry(referenceEnquiryForm)
  const seo = referenceSeo && normalizeEntry(referenceSeo)

  if (!contactDetails || !enquiryForm || !seo) return

  return {
    id,
    title,
    locale,
    slug: CONTACT_US_PAGE_SLUG,
    alternates,
    seo: mapSeo(seo),
    previewDetails: { entryId: id },
    enquiryForm: mapEnquiryForm(enquiryForm),
    components: await mapComponents(components, locale),
    contactDetails: contactDetails
      ? {
          ...mapContactDetails(contactDetails),
          previewDetails: contactDetails.sys?.id ? { entryId: contactDetails.sys.id } : undefined,
        }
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
