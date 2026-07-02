'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

import LinkIcon from '@repo/ui/components/atoms/icons/link/Link'
import Link from '@repo/ui/components/atoms/link/Link'
import Tooltip from '@repo/ui/components/atoms/tooltip/Tooltip'

export interface SocialShareButtonsProps {
  url: string
}
const SocialShareButtons = ({ url }: SocialShareButtonsProps): JSX.Element => {
  const mountedRef = useRef(true)
  const formatMessage = useTranslations()
  const encodedUrl = encodeURIComponent(url)
  const [showCopied, setShowCopied] = useState(false)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const mainPlatform = [
    {
      type: 'twitter',
      shareLink: `https://twitter.com/intent/tweet?url=${encodedUrl}`,
    },
    { type: 'linkedin', shareLink: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}` },
    { type: 'facebook', shareLink: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
  ]

  function onCopyClick() {
    void navigator.clipboard.writeText(url).then(() => {
      setShowCopied(true)
      setTimeout(() => {
        if (mountedRef.current) {
          setShowCopied(false)
        }
      }, 3000)
    })
  }

  return (
    <div className="mb-12 grid grid-cols-2 gap-4 sm:flex sm:gap-0">
      {mainPlatform.map((platform, index) => {
        return (
          <Link
            key={index}
            intent="socialShareLink"
            href={`${platform.shareLink}`}
            className="twitter-share-button fb-share-button sm:mr-4"
          >
            <svg className="mr-2 h-4 w-4" role="img" aria-label={platform.type}>
              <use xlinkHref={`/images/brands.svg#${platform.type}`} />
            </svg>
            {platform.type === 'twitter' ? formatMessage('tweet') : formatMessage('share')}
          </Link>
        )
      })}
      <button
        onClick={onCopyClick}
        className="border-grey-200 relative flex w-full justify-center rounded-lg border-[1px] px-4 py-3.5 text-sm sm:w-fit"
        type="button"
      >
        <LinkIcon />
        {formatMessage('copyLink')}
        <Tooltip position="bottom" visible={showCopied}>
          {formatMessage('copiedToClipboard')}
        </Tooltip>
      </button>
    </div>
  )
}

export default SocialShareButtons
