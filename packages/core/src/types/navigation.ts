import type { ImageData, LinkData, LocalizedGetter, SocialLink } from './base'
import type { WithPreviewDetails } from './preview'
import type { Localized } from './utility'

export interface MenuData extends WithPreviewDetails {
  title: string
  items: MenuItem[]
}

export interface MenuItem extends WithPreviewDetails {
  title: string
  href: string
}

export interface FooterData extends WithPreviewDetails {
  logo: ImageData
  menu: MenuData[]
  missionStatement: string
  socialLinks: SocialLink[]
  copyright: string
  contactPage?: LinkData
  privacyPolicyPage?: LinkData
  privacyPolicyLinkFormat?: string
}
export type LocalizedFooterData = Localized<FooterData>
export type GetFooter = LocalizedGetter<FooterData>

export interface HeaderData extends WithPreviewDetails {
  siteName: string
  logo: ImageData
  menu: MenuData
}
export type LocalizedHeaderData = Localized<HeaderData>
export type GetHeader = LocalizedGetter<HeaderData>
