import { Asset } from 'contentful'
import invariant from 'tiny-invariant'

import { CONTACT_US_PAGE_SLUG } from '@repo/core/config/slugs'
import { GetFooter } from '@repo/core/types'
import { isTruthy } from '@repo/core/utils/guards'

import { mapCombinedLink, mapImage, mapMenu, mapSocialLinks } from './mappings/general'
import { getEntry } from './sdk'
import { UrlFields } from './types/built-in'
import { MenuGroupFields, Reference, SocialLinkFields } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { forLocales, normalizeEntry } from './utils'

interface FooterFields {
  logo: Asset
  copyright: string
  missionStatement: string
  menu: Reference<MenuGroupFields>[]
  socialLinks: Reference<SocialLinkFields>[]
  contactPageLinkTitle: string
  privacyPolicyPageLinkTitle: string
  privacyPolicyPage: Reference<UrlFields>
  privacyPolicyLinkFormat?: string
}

export const getFooter: GetFooter = async (locales) => {
  return forLocales(locales, async (locale) => {
    const response = await getEntry<FooterFields>(ContentType.footer, { locale })
    invariant(response, `Footer not found for locale: ${locale}`)

    const {
      sys: { id: entryId },
      logo,
      missionStatement,
      socialLinks,
      menu,
      copyright,
      contactPageLinkTitle,
      privacyPolicyPageLinkTitle,
      privacyPolicyLinkFormat,
      privacyPolicyPage,
    } = response
    const contactPage = { title: contactPageLinkTitle, href: CONTACT_US_PAGE_SLUG }

    return {
      logo: mapImage(logo),
      missionStatement,
      socialLinks: socialLinks
        .map(normalizeEntry)
        .filter(isTruthy)
        .map((link) => mapSocialLinks(link)),
      menu: menu
        .map(normalizeEntry)
        .filter(isTruthy)
        .map((item) => mapMenu(item)),
      copyright,
      contactPage,
      privacyPolicyLinkFormat,
      privacyPolicyPage: mapCombinedLink({ title: privacyPolicyPageLinkTitle, referenceLink: privacyPolicyPage }),
      previewDetails: entryId ? { entryId } : undefined,
    }
  })
}
