'use client'

import { ReactNode } from 'react'

import SocialShareButtons from '@repo/ui/components/molecules/social-share-buttons/SocialShareButtons'

export interface ArticlePageClientProps {
  pageUrl: string
  children: ReactNode
}

const ArticlePageClient = ({ pageUrl, children }: ArticlePageClientProps): JSX.Element => {
  return (
    <>
      <SocialShareButtons url={pageUrl} />
      {children}
    </>
  )
}

export default ArticlePageClient
