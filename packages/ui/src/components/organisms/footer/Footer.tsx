import { FooterData } from '@repo/core/types'

import Divider from '@repo/ui/components/atoms/divider/Divider'
import Link from '@repo/ui/components/atoms/link/Link'
import Logo from '@repo/ui/components/atoms/logo/Logo'
import FooterNavigation from '@repo/ui/components/molecules/footer-navigation/FooterNavigation'
import SocialIconList from '@repo/ui/components/molecules/social-icon-list/SocialIconList'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

import FooterPrivacyPolicy from './FooterPrivacyPolicy'

export type FooterProps = FooterData & {
  locale: string
}

const Footer = ({
  logo,
  missionStatement,
  socialLinks,
  menu,
  contactPage,
  copyright,
  privacyPolicyLinkFormat,
  privacyPolicyPage,
  previewDetails,
  locale,
}: FooterProps): JSX.Element => {
  return (
    <>
      <footer className="py-16">
        <div className="flex flex-col items-start space-y-12 pb-16 md:space-y-8">
          <div className="gap-4 md:grid md:grid-cols-12 md:gap-16">
            <div className="md:col-span-6 lg:col-span-4">
              <div className="flex h-full flex-col items-start space-y-5">
                <Logo {...logo} />
                {missionStatement && (
                  <p {...getPreviewEditTags(previewDetails, 'missionStatement')}>{missionStatement}</p>
                )}
                <SocialIconList items={socialLinks} />
              </div>
            </div>
            <div className="pt-12 md:col-span-6 md:pt-0 lg:col-span-8">
              <FooterNavigation menu={menu} />
            </div>
          </div>
          {contactPage && contactPage.href && (
            <Link intent="cta" href={contactPage.href} {...getPreviewEditTags(contactPage?.previewDetails, 'title')}>
              {contactPage.title}
            </Link>
          )}
        </div>
        <Divider />
        <p className="mt-12" {...getPreviewEditTags(previewDetails, 'copyright')}>
          &copy; {new Date().getFullYear()} {copyright}
        </p>
        {privacyPolicyPage && privacyPolicyPage.href && (
          <div {...getPreviewEditTags(previewDetails, 'privacyPolicyLinkFormat')}>
            <FooterPrivacyPolicy
              locale={locale}
              linkFormat={privacyPolicyLinkFormat || '{link}'}
              privacyPolicyPage={privacyPolicyPage}
            />
          </div>
        )}
      </footer>
    </>
  )
}

export default Footer
