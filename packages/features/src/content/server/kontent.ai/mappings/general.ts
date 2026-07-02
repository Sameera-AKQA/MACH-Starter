import { ElementModels, Elements } from '@kontent-ai/delivery-sdk'

import { CONTACT_US_PAGE_SLUG, NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import {
  SeoData,
  ImageData,
  LinkData,
  FeatureItem,
  FileData,
  Category,
  MenuData,
  SocialLink,
  ContactDetailsProps,
  EnquiryFormProps,
  FormFieldData,
  SocialLinkType,
  EnquiryFormData,
} from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import {
  CategoryFields,
  CombinedLinkFields,
  FeatureItemFields,
  ReferenceLinkFields,
  SeoFields,
  MenuGroupFields,
  SocialLinkFields,
  ContactDetailsFields,
  EnquiryFormFields,
  FormFieldFields,
  CustomLinkedItem,
  LinkedItem,
} from '../types/component-content-type'
import { PageContentType } from '../types/content-types'

export function mapBooleanField(field: Elements.MultipleChoiceElement, trueLabel = 'yes'): boolean {
  return field.value[0]?.name.toLowerCase() === trueLabel
}

export function mapImage(asset: Camelize<ElementModels.AssetModel>): ImageData
export function mapImage(asset: Camelize<ElementModels.AssetModel> | undefined): ImageData | undefined
export function mapImage(asset: null | undefined): undefined
export function mapImage(asset: Camelize<ElementModels.AssetModel> | undefined | null): ImageData | undefined {
  if (!asset) return
  const { url, type, width, height, description, renditions } = asset

  return {
    url: renditions?.default?.query ? `${url}?${renditions?.default.query}` : url,
    alt: description || '',
    contentType: type,
    width: renditions?.default?.width || width || 0,
    height: renditions?.default?.height || height || 0,
  }
}

export function mapFile(asset: Camelize<ElementModels.AssetModel>): FileData
export function mapFile(asset: Camelize<ElementModels.AssetModel> | undefined): FileData | undefined
export function mapFile(asset: null | undefined): undefined
export function mapFile(asset: Camelize<ElementModels.AssetModel> | undefined | null): FileData | undefined {
  if (!asset) return

  const { name, url, size, description, renditions } = asset

  return {
    url: renditions?.default?.query ? `${url}?${renditions?.default.query}` : url,
    fileName: name || '',
    fileSize: String(size),
    title: description || '',
  }
}

export function mapFileLink(file: Camelize<ElementModels.AssetModel>): LinkData
export function mapFileLink(file: null | undefined): undefined
export function mapFileLink(file: Camelize<ElementModels.AssetModel> | undefined | null): LinkData | undefined {
  if (!file) return

  const { url, description } = file
  return { title: description || '', href: url }
}

export function mapMenu(menu: Camelize<MenuGroupFields>, entryId?: string): MenuData
export function mapMenu(menu: Camelize<MenuGroupFields> | undefined, entryId?: string): MenuData | undefined
export function mapMenu(menu: null | undefined, entryId?: string): undefined
export function mapMenu(menu: Camelize<MenuGroupFields> | undefined | null, entryId?: string): MenuData | undefined {
  if (!menu) return undefined

  const {
    title: { value: title },
    items,
  } = menu

  return {
    title,
    previewDetails: entryId ? { entryId } : undefined,
    items: items.value.map((item) => mapCombinedLink(item.elements, item.system.id)).filter(isDefined),
  }
}

export function mapSocialLinks(socialLink: Camelize<SocialLinkFields>): SocialLink
export function mapSocialLinks(socialLink: null | undefined): undefined
export function mapSocialLinks(socialLink: Camelize<SocialLinkFields> | undefined | null): SocialLink | undefined {
  if (!socialLink) return
  const { title, type, link } = socialLink
  return {
    title: title.value,
    type: type.value[0]?.name.toLowerCase() as SocialLinkType,
    href: link.value,
  }
}

export function mapCategory(category: Camelize<LinkedItem<CategoryFields>>): Category
export function mapCategory(category: null | undefined): undefined
export function mapCategory(category: Camelize<LinkedItem<CategoryFields>> | undefined | null): Category | undefined {
  if (!category) return undefined

  const {
    system: { codename },
    elements: {
      key: { value: key },
      title: { value: title },
      link,
    },
  } = category

  if (!key || !title) return undefined

  return {
    id: codename,
    key,
    title,
    link: link && mapInternalLink(link),
  }
}

export function mapCoordinates(position: string): google.maps.LatLngLiteral
export function mapCoordinates(position: null | undefined): undefined
export function mapCoordinates(position: string | undefined | null): google.maps.LatLngLiteral | undefined {
  if (!position) return undefined

  const [lat, lng] = position.split(',').map(Number)
  return !isNaN(lat) && !isNaN(lng) ? { lat, lng } : undefined
}

export function mapSeo(fields: Camelize<SeoFields>): SeoData {
  const {
    seoTitle: { value: title },
    seoDescription: { value: description },
    seoKeywords: { value: keywords },
    seoImage: image,
    seoNoIndex,
  } = fields
  return {
    title,
    description,
    keywords,
    image: image && mapImage(image.value[0]),
    noIndex: mapBooleanField(seoNoIndex),
  }
}

export function mapFormField(field: Camelize<LinkedItem<FormFieldFields>>): FormFieldData
export function mapFormField(field: null | undefined): undefined
export function mapFormField(
  field: Camelize<LinkedItem<FormFieldFields>> | undefined | null,
): FormFieldData | undefined {
  if (!field?.elements) return

  const {
    elements: {
      label: { value: label },
      placeholder: { value: placeholder },
    },
    system: { id: entryId },
  } = field

  return {
    label,
    placeholder,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

export function mapInternalLink(internalLink: Camelize<CustomLinkedItem<ReferenceLinkFields>>): LinkData
export function mapInternalLink(internalLink: null | undefined): undefined
export function mapInternalLink(
  internalLink: Camelize<CustomLinkedItem<ReferenceLinkFields>> | undefined | null,
): LinkData | undefined {
  if (!internalLink?.value?.[0]) return
  const {
    elements: { title },
  } = internalLink.value[0]

  return {
    title: title?.value ?? '',
    href: mapInternalLinkReferenceFields(internalLink),
  }
}

export const mapInternalLinkReferenceFields = (
  referenceField: Camelize<CustomLinkedItem<ReferenceLinkFields>> | undefined,
): string => {
  if (!referenceField?.value?.[0]) return ''

  const {
    system: { type },
    elements: { slug },
  } = referenceField.value[0]
  switch (type as unknown as PageContentType) {
    case PageContentType.contactUsPage:
      return CONTACT_US_PAGE_SLUG
    case PageContentType.newsLandingPage:
      return NEWS_PAGE_SLUG
  }

  return slug?.value ?? ''
}

export function mapCombinedLink(link: Camelize<CombinedLinkFields>, entryId?: string): LinkData {
  const {
    title: { value: title },
    referenceLink,
    externalLink,
    file,
  } = link

  const previewDetails = entryId ? { entryId } : undefined

  if (referenceLink?.value[0]) {
    return {
      title,
      href: mapInternalLink(referenceLink).href,
      previewDetails,
    }
  }

  if (externalLink?.value) {
    return { title, href: externalLink.value, previewDetails }
  }

  if (file?.value[0]) {
    return { title, href: file.value[0].url, previewDetails }
  }

  return {
    title,
    href: '',
    previewDetails,
  }
}

export function mapFeatureItem(item: Camelize<LinkedItem<FeatureItemFields>>): FeatureItem {
  const {
    elements: { title, body, image, link },
    system: { id: entryId },
  } = item

  return {
    title: title.value,
    body: body.value,
    image: mapImage(image.value[0]),
    link: link && mapCombinedLink(link.value[0].elements, link.value[0].system.id),
    previewDetails: entryId ? { entryId } : undefined,
  }
}

export function mapContactDetails(contactDetails: Camelize<ContactDetailsFields>, entryId?: string): ContactDetailsProps
export function mapContactDetails(contactDetails: null | undefined, entryId?: string): undefined
export function mapContactDetails(
  contactDetails: Camelize<ContactDetailsFields> | undefined | null,
  entryId?: string,
): ContactDetailsProps | undefined {
  if (!contactDetails) return
  const { socialHeading, socialLinks, addressHeading, address, email } = contactDetails
  const socialLinksArray = socialLinks?.value?.map((link) => mapSocialLinks(link.elements)) ?? []
  return {
    socialHeading: socialHeading?.value,
    socialItems: socialLinksArray.filter(isDefined),
    addressHeading: addressHeading?.value,
    address: address?.value,
    email: email?.value,
    previewDetails: entryId ? { entryId } : undefined,
  }
}

export function mapEnquiryForm(
  {
    title,
    description,
    nameField,
    emailField,
    messageField,
    primaryButtonText,
    successMessage,
    errorMessage,
  }: Camelize<EnquiryFormFields>,
  entryId?: string,
): EnquiryFormProps {
  return {
    title: title?.value,
    description: description.value,
    previewDetails: entryId ? { entryId } : undefined,
    formData: {
      nameField: mapFormField(nameField?.value?.[0]),
      emailField: mapFormField(emailField?.value?.[0]),
      messageField: mapFormField(messageField?.value?.[0]),
      primaryButtonText: primaryButtonText.value,
      successMessage: successMessage.value,
      errorMessage: errorMessage.value,
      previewDetails: entryId ? { entryId } : undefined,
    } as EnquiryFormData,
  }
}
