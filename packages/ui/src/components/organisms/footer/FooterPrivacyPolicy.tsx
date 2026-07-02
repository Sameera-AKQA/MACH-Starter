'use client'

import { createTranslator } from 'next-intl'

import { LinkData } from '@repo/core/types'

import Link from '@repo/ui/components/atoms/link/Link'

export interface FooterPrivacyPolicyProps {
  locale: string
  linkFormat: string
  privacyPolicyPage: LinkData
}

const FooterPrivacyPolicy = ({ locale, linkFormat, privacyPolicyPage }: FooterPrivacyPolicyProps): JSX.Element => {
  const formatMessage = createTranslator({ locale, messages: { privacy: linkFormat } })

  return (
    <p className="mt-6">
      {formatMessage.rich('privacy', {
        link: () => (
          <Link key="privacyPolicy" href={privacyPolicyPage.href}>
            {privacyPolicyPage.title}
          </Link>
        ),
      })}
    </p>
  )
}

export default FooterPrivacyPolicy
