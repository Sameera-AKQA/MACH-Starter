import { CONTACT_US_PAGE_SLUG } from '@repo/core/config/slugs'
import { GetContactUsPage, GetPageForIndexing, IndexDocument } from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'

import { getIndexingBasicFields } from '../common/utils'
import { mapComponents, mapContactDetails, mapEnquiryForm } from './mappings/components'
import { mapSeo } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { createPreviewStack, getEntry } from './sdk'
import { PageContentType } from './types/content-types'
import { ComponentFields, ContactDetailsFields, EnquiryFormFormFields, SeoFields } from './types/global-fields'
import { forLocales } from './utils'

type ContactUsPageFields = {
  title: string
  seo: SeoFields
  enquiry_form: EnquiryFormFormFields
  components: ComponentFields[]
  contact_details?: ContactDetailsFields[]
}

export const getContactUsPage: GetContactUsPage = async (
  locale,
  locales,
  draftMode?: boolean,
  previewHash?: string,
) => {
  const stack = draftMode ? createPreviewStack(previewHash, PageContentType.contactUsPage) : undefined

  const rawEntry = await getEntry<ContactUsPageFields>(
    PageContentType.contactUsPage,
    (q) =>
      q
        .language(locale)
        .includeReference(['contact_details'])
        .only('contact_details', ['address', 'address_heading', 'email', 'social_heading', 'social_links']),
    stack,
  )
  if (!rawEntry) return

  applyPreviewTags(rawEntry, PageContentType.contactUsPage, locale)
  const entry = camelizeWithEditTags(rawEntry)

  const { uid, title, seo, enquiryForm, components, contactDetails, $ } = entry

  const alternates = locales.map((l) => ({ slug: CONTACT_US_PAGE_SLUG, locale: l }))

  return {
    id: uid,
    title,
    locale,
    slug: CONTACT_US_PAGE_SLUG,
    alternates,
    seo: mapSeo(seo),
    previewDetails: extractEditTags({ $ }),
    enquiryForm: mapEnquiryForm(enquiryForm),
    components: await mapComponents(components, locale, stack),
    contactDetails: mapContactDetails(contactDetails?.[0] as Camelize<ContactDetailsFields> & { uid?: string }),
  }
}

export const getContactUsPageForIndexing: GetPageForIndexing = async (locales) => {
  return forLocales(locales, async (locale) => {
    const page = await getContactUsPage(locale, locales)
    if (!page || page.seo.noIndex) return {} as IndexDocument

    return getIndexingBasicFields(page)
  })
}
