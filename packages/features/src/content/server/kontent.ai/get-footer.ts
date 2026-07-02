import { Elements, IContentItemElements } from '@kontent-ai/delivery-sdk'
import invariant from 'tiny-invariant'

import { CONTACT_US_PAGE_SLUG } from '@repo/core/config/slugs'
import { GetFooter } from '@repo/core/types'

import { mapImage, mapSocialLinks, mapMenu, mapInternalLink } from './mappings/general'
import { getEntry } from './sdk'
import { CustomLinkedItem, CombinedLinkFields, MenuGroupFields, SocialLinkFields } from './types/component-content-type'
import { ContentType } from './types/content-types'
import { forLocales } from './utils'

interface FooterFields extends IContentItemElements {
  logo: Elements.AssetsElement
  missionStatement: Elements.TextElement
  socialLinks: CustomLinkedItem<SocialLinkFields>
  menu: CustomLinkedItem<MenuGroupFields>
  copyright: Elements.TextElement
  contactPageLinkTitle: Elements.TextElement
  privacyPolicyPageLinkTitle: Elements.TextElement
  privacyPolicyLinkFormat: Elements.TextElement
  privacyPolicyPage: CustomLinkedItem<CombinedLinkFields>
}

export const getFooter: GetFooter = async (locales) => {
  return forLocales(locales, async (locale) => {
    const footerFields = await getEntry<FooterFields>(ContentType.footer, (query) => query.languageParameter(locale))
    invariant(footerFields, `Footer not found for locale: ${locale}`)

    const {
      system: { id: entryId },
      logo,
      missionStatement: { value: missionStatement },
      socialLinks,
      menu,
      copyright: { value: copyright },
      contactPageLinkTitle: { value: contactPageLinkTitle },
      privacyPolicyLinkFormat: { value: privacyPolicyLinkFormat },
      privacyPolicyPageLinkTitle: { value: privacyPolicyPageLinkTitle },
      privacyPolicyPage,
    } = footerFields

    return {
      logo: logo?.value?.[0]
        ? mapImage(logo.value[0])
        : {
            title: '',
            url: '',
            alt: '',
            contentType: '',
            width: 0,
            height: 0,
          },
      missionStatement,
      socialLinks: socialLinks?.value?.map(({ elements }) => mapSocialLinks(elements)) || [],
      menu: menu?.value?.map(({ elements, system }) => mapMenu(elements, system.id)) || [],
      copyright,
      contactPage: { title: contactPageLinkTitle, href: CONTACT_US_PAGE_SLUG },
      privacyPolicyLinkFormat,
      privacyPolicyPage: { title: privacyPolicyPageLinkTitle, href: mapInternalLink(privacyPolicyPage).href },
      previewDetails: entryId ? { entryId } : undefined,
    }
  })
}
