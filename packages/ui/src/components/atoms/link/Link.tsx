import { VariantProps, cva, cx } from 'class-variance-authority'
import NextLink from 'next/link'
import { ReactNode } from 'react'

import { buildSiteUrl, isEmailAddress, isHashUrl, isRelativeUrl, prependMailto } from '@repo/core/utils/url'

import ArrowHorizontal from '@repo/ui/components/atoms/icons/arrow-horizontal/ArrowHorizontal'

const linkStyles = cva('cursor:pointer', {
  variants: {
    intent: {
      /** Default link styling, for body copy, etc. */
      default: 'underline',
      /** Link style for navigation */
      navigation: 'hover:underline',
      /**  Link Style for Header Navigation */
      badgeLink:
        'inline-block w-fit whitespace-nowrap rounded-md px-3 py-0.5 text-center font-medium hover:bg-grey-100',
      /** Link style for breadcrumbs navigation */
      breadcrumbs: 'mx-4 flex text-sm underline first:ml-0',
      /** Call to action link style */
      cta: 'inline-flex items-center border-b-2 pb-1 font-semibold leading-none',
      /**  Link Style for Asset Download */
      ctaDownload: 'border-b-2 text-base font-semibold leading-none',
      /** Image */
      image: 'hover:underline',
      /** social links to share articles or pages */
      socialShareLink:
        'flex w-full justify-center rounded-lg border-[1px] border-grey-200 px-4 py-3.5 text-sm sm:w-fit',
      /** social links for Contact Page */
      socialLink: 'flex w-full items-center rounded-lg border-[1px] border-grey-900 px-6 py-3 text-sm font-medium',
      /** links for paging */
      paging: 'border-t border-b border-grey-300 px-3 py-1.5 first:rounded-l-md last:rounded-r-md',
      category: 'mr-4 mb-4 rounded-md bg-grey-100 px-2.5 py-0.5 text-xs',
    },
  },
  defaultVariants: {
    intent: 'default',
  },
})

export interface LinkProps extends VariantProps<typeof linkStyles> {
  /** An HTML id attribute for the link*/
  id?: string
  /** The URL to link to. Internal URLs will be prefixed with the current locale.  */
  href: string
  /** Link content */
  children: ReactNode
  className?: string
  textColorOverride?: string
  ariaLabel?: string
  fontSizeOverride?: string
  openInNewPage?: boolean
  locale?: string
}

type LinkStyleOverridesArgs = Pick<LinkProps, 'intent' | 'textColorOverride' | 'fontSizeOverride'>

function linkStyleOverrides({
  intent,
  textColorOverride,
  fontSizeOverride,
}: LinkStyleOverridesArgs): string | undefined {
  switch (intent) {
    case 'cta':
      return cx(textColorOverride ?? 'border-primary-600 text-primary-600', fontSizeOverride ?? 'text-xl')
    case 'ctaDownload':
      return textColorOverride ?? 'border-primary-600 text-primary-600'
    case 'paging':
      return textColorOverride ?? 'bg-white text-grey-900'
  }
}

const Link = ({
  id,
  intent = 'default',
  href,
  children,
  className,
  textColorOverride,
  fontSizeOverride,
  ariaLabel,
  openInNewPage,
  locale,
  ...rest
}: LinkProps): JSX.Element => {
  const isRelative = isRelativeUrl(href)
  const isHash = isHashUrl(href)
  const isEmail = isEmailAddress(href)
  if (isRelative) {
    href = buildSiteUrl(href)
  } else if (isEmail) {
    href = prependMailto(href)
  }
  const isExternal = !isRelative && !isHash && !isEmail

  // If openInNewPage is explicitly provided, use it. Otherwise, check if the link is external.
  const shouldOpenInNewPage = openInNewPage ?? isExternal

  return (
    <NextLink
      href={href}
      scroll={!isHash}
      locale={locale}
      id={id}
      className={cx(
        linkStyles({ intent }),
        linkStyleOverrides({ intent, textColorOverride, fontSizeOverride }),
        className,
      )}
      target={shouldOpenInNewPage ? '_blank' : undefined}
      rel={shouldOpenInNewPage ? 'noopener' : undefined} // See https://web.dev/external-anchors-use-rel-noopener/
      aria-label={ariaLabel ? ariaLabel : undefined}
      {...rest}
    >
      {children}
      {intent === 'cta' && <ArrowHorizontal className="ml-2" />}
    </NextLink>
  )
}

export default Link
