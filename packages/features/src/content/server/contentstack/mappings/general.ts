import { CONTACT_US_PAGE_SLUG, NEWS_PAGE_SLUG } from '@repo/core/config/slugs'
import {
  Category,
  ContentstackEditTags,
  FileData,
  FormFieldData,
  ImageData,
  LinkData,
  MenuData,
  SeoData,
  SocialLink,
} from '@repo/core/types'
import { Camelize } from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { extractEditTags } from '../preview-tags'
import { ContentstackAsset } from '../types/built-in'
import { PageContentType } from '../types/content-types'
import {
  CategoryFields,
  FileLinkFields,
  FormField,
  InternalLinkFields,
  InternalLinkReferenceFields,
  MenuFields,
  SeoFields,
  SocialLinkFields,
} from '../types/global-fields'

type FieldsWithEditTags = { $?: ContentstackEditTags['$'] }

export function mapImage(asset: Camelize<ContentstackAsset>): ImageData
export function mapImage(asset: Camelize<ContentstackAsset | undefined>): ImageData | undefined
export function mapImage(asset: null | undefined): undefined
export function mapImage(
  asset: Camelize<ContentstackAsset> | Camelize<ContentstackAsset | undefined> | undefined | null,
): ImageData | undefined {
  if (!asset) return

  const { contentType, url, dimension } = asset

  return {
    url,
    alt: asset.description || asset.title,
    contentType,
    width: dimension?.width,
    height: dimension?.height,
  }
}

export function mapFile(asset: Camelize<ContentstackAsset>): FileData
export function mapFile(asset: Camelize<ContentstackAsset | undefined>): FileData | undefined
export function mapFile(asset: null | undefined): undefined
export function mapFile(
  asset: Camelize<ContentstackAsset> | Camelize<ContentstackAsset | undefined> | undefined | null,
): FileData | undefined {
  if (!asset) return

  const { filename: fileName, url, fileSize, title } = asset

  return {
    url,
    fileName,
    fileSize,
    title,
  }
}

export function mapInternalLink(internalLink: Camelize<InternalLinkFields> & FieldsWithEditTags): LinkData
export function mapInternalLink(internalLink: null | undefined): undefined
export function mapInternalLink(
  internalLink: (Camelize<InternalLinkFields> & FieldsWithEditTags) | undefined | null,
): LinkData | undefined {
  if (!internalLink) return

  const { title = '', reference = [] } = internalLink
  return {
    title,
    href: mapInternalLinkReferenceFields(reference[0]),
    previewDetails: extractEditTags(internalLink),
  }
}

export const mapInternalLinkReferenceFields = (
  referenceField: Camelize<InternalLinkReferenceFields> | undefined,
): string => {
  if (!referenceField) return ''
  switch (referenceField.ContentTypeUid as PageContentType) {
    case PageContentType.contactUsPage:
      return CONTACT_US_PAGE_SLUG
    case PageContentType.newsLandingPage:
      return NEWS_PAGE_SLUG
  }
  return referenceField.url ?? ''
}

export function mapFileLink(fileLink: Camelize<FileLinkFields> & FieldsWithEditTags): LinkData
export function mapFileLink(fileLink: null | undefined): undefined
export function mapFileLink(
  fileLink: (Camelize<FileLinkFields> & FieldsWithEditTags) | undefined | null,
): LinkData | undefined {
  if (!fileLink) return

  const { title = '', reference } = fileLink
  return {
    title: title || reference?.title || '',
    href: reference?.url ?? '',
    previewDetails: extractEditTags(fileLink),
  }
}

export function mapMenu(
  menu: (Camelize<MenuFields> & FieldsWithEditTags) | undefined | null,
  entryId?: string,
): MenuData | undefined {
  if (!menu) return

  const entryPreviewDetails = extractEditTags(menu)
  return {
    title: menu.title,
    previewDetails: entryId || entryPreviewDetails ? { entryId, ...entryPreviewDetails } : undefined,
    items: menu.items
      .map((item) => {
        if ('internal' in item) {
          return { ...mapInternalLink(item.internal) }
        } else if ('external' in item) {
          return {
            ...item.external.link,
            previewDetails: extractEditTags(item.external as FieldsWithEditTags),
          }
        } else if ('file' in item) {
          return mapFileLink(item.file)
        }
      })
      .filter(isDefined),
  }
}

export function mapSocialLinks(socialLinks: Camelize<SocialLinkFields>): SocialLink[]
export function mapSocialLinks(socialLinks: null | undefined): undefined
export function mapSocialLinks(socialLinks: Camelize<SocialLinkFields> | undefined | null): SocialLink[] | undefined {
  if (!socialLinks) return undefined
  return socialLinks.items.map(({ type, link: { title, href } }) => ({
    type,
    href,
    title: title || type,
  }))
}

export function mapCategory(category: Camelize<CategoryFields>): Category
export function mapCategory(category: null | undefined): undefined
export function mapCategory(category: Camelize<CategoryFields> | undefined | null): Category | undefined {
  if (!category || !category.title) return undefined

  const { uid, key, title, link } = category
  return {
    id: uid,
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
  const { title, description, keywords, image, noIndex } = fields
  return {
    title,
    description,
    keywords,
    image: mapImage(image),
    noIndex,
  }
}

export function mapFormField(field: Camelize<FormField> & FieldsWithEditTags): FormFieldData
export function mapFormField(field: null | undefined): undefined
export function mapFormField(
  field: (Camelize<FormField> & FieldsWithEditTags) | undefined | null,
): FormFieldData | undefined {
  if (!field) return

  const { label, placeholder } = field
  return {
    label,
    placeholder,
    previewDetails: extractEditTags(field),
  }
}
