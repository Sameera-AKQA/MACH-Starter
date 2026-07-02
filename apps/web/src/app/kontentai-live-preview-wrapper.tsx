'use client'

import KontentSmartLink, { KontentSmartLinkEvent } from '@kontent-ai/smart-link'
import { useEffect, type ReactNode } from 'react'

interface KontentLivePreviewWrapperProps {
  environmentId: string
  languageCodename: string
  children: ReactNode
}

export const KontentaiLivePreviewWrapper = ({
  environmentId,
  languageCodename,
  children,
}: KontentLivePreviewWrapperProps): JSX.Element => {
  const sdk = KontentSmartLink.initialize({
    defaultDataAttributes: {
      projectId: environmentId,
      languageCodename,
    },
  })

  useEffect(() => {
    sdk.on(KontentSmartLinkEvent.Refresh, (_data: unknown, _metadata: unknown, originalRefresh: () => void) => {
      void fetch(`/api/revalidate?pathname=${window.location.pathname}`).then(() => {
        originalRefresh()
      })
    })

    return () => {
      sdk.destroy()
    }
  }, [environmentId, languageCodename, sdk])

  return <>{children}</>
}
