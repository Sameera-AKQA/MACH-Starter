import { Asset, EntryFields } from 'contentful'

import {
  Category,
  ContactDetailsProps,
  EnquiryFormData,
  EnquiryFormProps,
  FeatureItem,
  FileData,
  FormFieldData,
  ImageData,
  LinkData,
  MenuData,
  RelatedContentProps,
  SeoData,
  SocialLink,
} from '@repo/core/types'
import { isDefined } from '@repo/core/utils/guards'
import { formatExternalUrl } from '@repo/core/utils/url'

import { NormalizedEntry } from '../types/built-in'
import {
  CategoryFields,
  CombinedLinkFields,
  ContactDetailsFields,
  EnquiryFormFields,
  FeatureItemFields,
  FormFieldFields,
  MenuGroupFields,
  Reference,
  RelatedContentFields,
  SeoFields,
  SocialLinkFields,
} from '../types/component-content-type'
import { normalizeEntry } from '../utils'

export function mapImage(asset: Asset): ImageData
export function mapImage(asset: Asset | undefined): ImageData | undefined
export function mapImage(asset: null | undefined): undefined
export function mapImage(asset: Asset | undefined | null): ImageData | undefined {
  if (!asset) return

  const {
    file: {
      contentType,
      url,
      details: { image },
    },
    description,
    title,
  } = asset.fields

  return {
    url: formatExternalUrl(url),
    alt: description || title,
    contentType,
    width: image?.width,
    height: image?.height,
  }
}

export function mapFileLink(file: Asset): LinkData
export function mapFileLink(file: null | undefined): undefined
export function mapFileLink(file: Asset | undefined | null): LinkData | undefined {
  if (!file) return

  const {
    file: { url },
    title,
  } = file.fields
  return { title, href: formatExternalUrl(url) }
}

export function mapCombinedLink(link: CombinedLinkFields, entryId?: string): LinkData {
  const { title, referenceLink, externalLink, file } = link
  const previewDetails = entryId ? { entryId } : undefined
  if (referenceLink) {
    return {
      title: title,
      href: normalizeEntry(referenceLink)?.url ?? '',
      previewDetails,
    }
  }
  if (externalLink) {
    return { title, href: externalLink ?? '', previewDetails }
  }
  if (file) {
    return { ...mapFileLink(file), title, previewDetails }
  }

  return {
    title,
    href: '',
    previewDetails,
  }
}

export function mapMenu(menu: MenuGroupFields): MenuData
export function mapMenu(menu: MenuGroupFields | undefined): MenuData | undefined
export function mapMenu(menu: null | undefined): MenuData | undefined
export function mapMenu(menu: MenuGroupFields | undefined | null): MenuData | undefined {
  if (!menu) return undefined

  const { title, items } = menu
  const entryId = (menu as { sys?: { id?: string } }).sys?.id

  return {
    title,
    previewDetails: entryId ? { entryId } : undefined,
    items: items
      .map(normalizeEntry)
      .filter(isDefined)
      .map((link) => mapCombinedLink(link, link.sys?.id)),
  }
}

export function mapSocialLinks(socialLink: SocialLinkFields): SocialLink
export function mapSocialLinks(socialLink: NormalizedEntry<SocialLinkFields>): SocialLink
export function mapSocialLinks(socialLink: SocialLinkFields | undefined): SocialLink | undefined
export function mapSocialLinks(socialLink: null | undefined): undefined
export function mapSocialLinks(socialLink: SocialLinkFields | undefined | null): SocialLink | undefined {
  if (!socialLink) return
  const { title, type, link: href } = socialLink
  return { title, type, href }
}

export function mapFile(asset: Asset): FileData
export function mapFile(asset: null | undefined): undefined
export function mapFile(asset: Asset | undefined | null): FileData | undefined {
  if (!asset) return

  const {
    file: {
      fileName,
      url,
      details: { size },
    },
    title,
  } = asset.fields

  return {
    url: formatExternalUrl(url),
    fileName,
    fileSize: String(size),
    title,
  }
}

export function mapSeo(seo: SeoFields | undefined): SeoData {
  if (!seo)
    return {
      title: '',
      description: '',
      keywords: '',
      noIndex: false,
    }

  const { title, description, keywords = '', image, noIndex } = seo
  return {
    title,
    description,
    keywords,
    image: mapImage(image),
    noIndex,
  }
}

export function mapCategory(categoryEntry: NormalizedEntry<CategoryFields> | undefined | null): Category | undefined {
  if (!categoryEntry) return

  const {
    key,
    title,
    link: referenceLink,
    sys: { id },
  } = categoryEntry
  const category = {
    id,
    key,
    title,
  }
  const link = referenceLink && normalizeEntry(referenceLink)
  return link
    ? {
        ...category,
        link: mapCombinedLink(link),
      }
    : category
}

export function mapCoordinates(position: EntryFields.Location): google.maps.LatLngLiteral
export function mapCoordinates(position: null | undefined): undefined
export function mapCoordinates(
  position: EntryFields.Location | undefined | null,
): google.maps.LatLngLiteral | undefined {
  if (!position) return undefined
  const { lat: latitude, lon: longitude } = position
  return { lat: latitude, lng: longitude }
}

export function mapRelatedContent(
  content: (RelatedContentFields & { previewDetails?: { entryId?: string } }) | undefined,
): RelatedContentProps | undefined {
  if (!content) return
  const { title, items, previewDetails } = content
  return {
    title,
    previewDetails,
    items: items.map(normalizeEntry).filter(isDefined).map(mapFeatureItem),
  }
}

export function mapFeatureItem({ title, body, image, link, sys }: NormalizedEntry<FeatureItemFields>): FeatureItem {
  const normalizedLink = link && normalizeEntry(link)
  return {
    title,
    body,
    image: mapImage(image),
    link: normalizedLink && mapCombinedLink(normalizedLink, normalizedLink.sys?.id),
    previewDetails: sys?.id ? { entryId: sys.id } : undefined,
  }
}

export function mapContactDetails(contactDetails: ContactDetailsFields): ContactDetailsProps
export function mapContactDetails(contactDetails: ContactDetailsFields | undefined): ContactDetailsProps | undefined
export function mapContactDetails(contactDetails: null | undefined): undefined
export function mapContactDetails(
  contactDetails: ContactDetailsFields | undefined | null,
): ContactDetailsProps | undefined {
  if (!contactDetails) return
  const { socialHeading, socialLinks: socialLinksReferences, addressHeading, address, email } = contactDetails
  const socialLinks = socialLinksReferences?.map(normalizeEntry).filter(isDefined) ?? []
  return {
    socialHeading,
    socialItems: socialLinks.map((link) => mapSocialLinks(link)) ?? [],
    addressHeading,
    address,
    email,
  }
}

function mapFormField(reference: undefined): undefined
function mapFormField(reference: Reference<FormFieldFields>): FormFieldData
function mapFormField(reference: Reference<FormFieldFields> | undefined): FormFieldData | undefined {
  const formField = reference && normalizeEntry(reference)
  if (!formField) return
  const { placeholder, label, sys } = formField
  return {
    placeholder,
    label,
    previewDetails: sys?.id ? { entryId: sys.id } : undefined,
  }
}

export function mapEnquiryForm(enquiryFormEntry: EnquiryFormFields): EnquiryFormProps {
  const { title, description, nameField, emailField, messageField, primaryButtonText, successMessage, errorMessage } =
    enquiryFormEntry
  const entryId = (enquiryFormEntry as { sys?: { id?: string } }).sys?.id
  return {
    title,
    description,
    previewDetails: entryId ? { entryId } : undefined,
    formData: {
      nameField: mapFormField(nameField),
      emailField: mapFormField(emailField),
      messageField: mapFormField(messageField),
      primaryButtonText,
      successMessage,
      errorMessage,
      previewDetails: entryId ? { entryId } : undefined,
    } as EnquiryFormData,
  }
}
