'use client'

import ContentstackLivePreview from '@contentstack/live-preview-utils'
import { useEffect } from 'react'

interface ContentstackLivePreviewWrapperProps {
  apiKey: string
  environment: string
  branch?: string
  children: React.ReactNode
}

export const ContentstackLivePreviewWrapper = ({
  apiKey,
  environment,
  branch,
  children,
}: ContentstackLivePreviewWrapperProps): JSX.Element => {
  useEffect(() => {
    void ContentstackLivePreview.init({
      enable: true,
      ssr: true,
      editButton: { enable: true },
      stackDetails: { apiKey, environment, branch },
      clientUrlParams: {
        protocol: 'https',
        host: 'app.contentstack.com',
        port: 443,
      },
    })
  }, [apiKey, environment, branch])

  return <>{children}</>
}
