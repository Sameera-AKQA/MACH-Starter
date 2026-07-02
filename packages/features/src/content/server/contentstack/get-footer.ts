import invariant from 'tiny-invariant'

import { FooterData, GetFooter } from '@repo/core/types'

import { mapImage, mapInternalLink, mapMenu, mapSocialLinks } from './mappings/general'
import { applyPreviewTags, camelizeWithEditTags, extractEditTags } from './preview-tags'
import { getEntry } from './sdk'
import { ContentstackAsset } from './types/built-in'
import { ContentType } from './types/content-types'
import { InternalLinkFields, MenuFields, SocialLinkFields } from './types/global-fields'
import { forLocales, urlReference } from './utils'

interface FooterFields {
  uid: string
  contact_page: InternalLinkFields
  copyright: string
  logo: ContentstackAsset
  socialLinks: SocialLinkFields
  menu: MenuFields[]
  mission_statement: string
  privacy_policy_link_format?: string
  privacy_policy_page: InternalLinkFields
}

export const getFooter: GetFooter = async (locales) => {
  return forLocales(locales, async (locale) => {
    const rawEntry = await getEntry<FooterFields>(ContentType.footer, (q) =>
      q
        .language(locale)
        .includeReference(['contact_page.reference', 'privacy_policy_page.reference', 'menu.items.internal.reference'])
        .only([
          'logo',
          'mission_statement',
          'copyright',
          'social_links',
          'menu.title',
          'menu.items.external.link',
          'menu.items.internal.title',
          'menu.items.internal.reference',
          'menu.items.file.title',
          'menu.items.file.reference',
          'privacy_policy_link_format',
          'privacy_policy_page',
          'contact_page',
        ])
        .only(...urlReference('menu.items.internal.reference'))
        .only(...urlReference('contact_page.reference'))
        .only(...urlReference('privacy_policy_page.reference')),
    )
    invariant(rawEntry, `Footer not found for locale: ${locale}`)

    applyPreviewTags(rawEntry, ContentType.footer, locale)
    const response = camelizeWithEditTags(rawEntry)

    const {
      uid,
      logo,
      missionStatement,
      socialLinks,
      menu,
      copyright,
      contactPage,
      privacyPolicyLinkFormat,
      privacyPolicyPage,
      $,
    } = response
    const result: FooterData = {
      logo: mapImage(logo),
      missionStatement,
      socialLinks: mapSocialLinks(socialLinks),
      menu: menu.map((item) => mapMenu(item)).filter(Boolean) as FooterData['menu'],
      copyright,
      contactPage: mapInternalLink(contactPage),
      privacyPolicyLinkFormat: privacyPolicyLinkFormat,
      privacyPolicyPage: mapInternalLink(privacyPolicyPage),
      previewDetails: { entryId: uid, ...extractEditTags({ $ }) },
    }
    return result
  })
}
