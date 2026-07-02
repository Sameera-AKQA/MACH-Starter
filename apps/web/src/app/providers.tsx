'use client'

import { AbstractIntlMessages } from 'next-intl'
import { NextIntlClientProvider } from 'next-intl'
import { ReactNode } from 'react'

import { PageUrlData } from '@repo/core/types'

import { ImageContextProvider } from '@repo/ui/contexts/ImageContext'
import { PageContextProvider } from '@repo/ui/contexts/PageContext'

import { imageAdapter } from '@app/lib/config/images'

export interface ProvidersProps {
  children: ReactNode
  locale: string
  slug: string
  siteName: string
  alternates?: PageUrlData[]
  messages: AbstractIntlMessages
  timeZone: string
}

export function Providers({
  children,
  locale,
  slug,
  siteName,
  alternates = [],
  messages,
  timeZone,
}: ProvidersProps): JSX.Element {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone={timeZone}>
      <PageContextProvider siteName={siteName} alternates={alternates} locale={locale} slug={slug}>
        <ImageContextProvider imageAdapter={imageAdapter}>{children}</ImageContextProvider>
      </PageContextProvider>
    </NextIntlClientProvider>
  )
}
