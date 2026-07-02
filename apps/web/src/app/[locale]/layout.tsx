import { getMessages, getTimeZone, setRequestLocale } from 'next-intl/server'
import { draftMode } from 'next/headers'
import type { ReactNode } from 'react'

import { CMS_BRANCH, CMS_ENVIRONMENT, CMS_PROVIDER, CMS_SPACE_KEY, ENABLE_PREVIEW } from '@repo/core/config/environment'
import { DEFAULT_LOCALE } from '@repo/core/config/locales'
import { LocalizedFooterData, LocalizedHeaderData } from '@repo/core/types/navigation'

import FooterController from '@repo/ui/components/organisms/footer/FooterController'
import Layout from '@repo/ui/components/templates/layout/Layout'

import AppHeaderController from '@app/app/app-header-controller'
import { ContentfulLivePreviewWrapper } from '@app/app/contentful-live-preview-wrapper'
import { ContentstackLivePreviewWrapper } from '@app/app/contentstack-live-preview-wrapper'
import { KontentaiLivePreviewWrapper } from '@app/app/kontentai-live-preview-wrapper'
import { Providers } from '@app/app/providers'
import footerJson from '@app/lib/__generated__/footer.json'
import headerJson from '@app/lib/__generated__/header.json'
import { buildLanguageOptions } from '@app/lib/i18n/language-options'
import { locales } from '@app/lib/i18n/routing'

const headerData = headerJson as LocalizedHeaderData
const footerData = footerJson as LocalizedFooterData
const languageOptions = buildLanguageOptions()

function withLivePreview(content: ReactNode, locale: string, isPreview: boolean): ReactNode {
  if (!isPreview) return content

  switch (CMS_PROVIDER) {
    case 'contentful':
      return <ContentfulLivePreviewWrapper locale={locale}>{content}</ContentfulLivePreviewWrapper>
    case 'contentstack':
      return (
        <ContentstackLivePreviewWrapper apiKey={CMS_SPACE_KEY} environment={CMS_ENVIRONMENT} branch={CMS_BRANCH}>
          {content}
        </ContentstackLivePreviewWrapper>
      )
    case 'kontent.ai':
      return (
        <KontentaiLivePreviewWrapper environmentId={CMS_ENVIRONMENT} languageCodename={locale}>
          {content}
        </KontentaiLivePreviewWrapper>
      )
    default:
      return content
  }
}

export function generateStaticParams(): { locale: string }[] {
  return locales.map((locale) => ({ locale }))
}

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps): Promise<JSX.Element> {
  const { locale } = await params

  setRequestLocale(locale)

  const messages = await getMessages()
  const timeZone = await getTimeZone()

  const { siteName } = headerData[locale ?? DEFAULT_LOCALE]
  const { isEnabled: isDraftModeEnabled } = await draftMode()
  const isPreview = CMS_PROVIDER === 'contentstack' ? ENABLE_PREVIEW : isDraftModeEnabled && ENABLE_PREVIEW

  const layout = (
    <Layout
      header={<AppHeaderController data={headerData} languageOptions={languageOptions} />}
      content={children}
      footer={<FooterController data={footerData} locale={locale} />}
    />
  )

  return (
    <Providers locale={locale} slug="/" siteName={siteName} messages={messages} timeZone={timeZone}>
      {withLivePreview(layout, locale, isPreview)}
    </Providers>
  )
}
