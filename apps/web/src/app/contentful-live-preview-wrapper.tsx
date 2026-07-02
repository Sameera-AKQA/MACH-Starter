'use client'

import { ContentfulLivePreviewProvider } from '@contentful/live-preview/react'
import { useEffect, type ReactNode } from 'react'

interface ContentfulLivePreviewWrapperProps {
  locale: string
  children: ReactNode
}

const CONTENTFUL_ORIGIN_HOST = 'contentful.com'

export const ContentfulLivePreviewWrapper = ({ locale, children }: ContentfulLivePreviewWrapperProps): JSX.Element => {
  useEffect(() => {
    const onMessage = (event: MessageEvent): void => {
      if (!event.origin.includes(CONTENTFUL_ORIGIN_HOST)) return
      void fetch(`/api/revalidate?pathname=${window.location.pathname}`).then(() => {
        window.location.reload()
      })
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [locale])

  return (
    <ContentfulLivePreviewProvider locale={locale} enableInspectorMode enableLiveUpdates>
      {children}
    </ContentfulLivePreviewProvider>
  )
}
