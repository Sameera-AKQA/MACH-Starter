'use client'

import Head from 'next/head'

import { DEFAULT_LOCALE } from '@repo/core/config/locales'
import type { SeoData } from '@repo/core/types'
import { ABSOLUTE_WITH_TRAILING_SLASH, buildSiteUrl } from '@repo/core/utils/url'

import { useImageContext } from '@repo/ui/contexts/ImageContext'
import { usePageContext } from '@repo/ui/contexts/PageContext'

export interface SeoProps extends SeoData {
  openGraphType?: 'website' | 'article'
  // article only meta data
  author?: string
  publishedDate?: string
}

export default function Seo(props: SeoProps): JSX.Element {
  const { imageAdapter } = useImageContext()
  const { title, description, keywords, noIndex, image, openGraphType, author, publishedDate } = props
  const { siteName, locale, slug, alternates } = usePageContext()
  const scopedTitle = title ? `${title.trim()} | ${siteName}` : siteName
  const canonicalUrl = buildSiteUrl(slug, locale, ABSOLUTE_WITH_TRAILING_SLASH)

  return (
    <Head>
      <title>{scopedTitle}</title>

      {!noIndex ? (
        // Search meta tags
        <>
          {description ? <meta key="description" name="description" content={description} /> : null}
          {keywords ? <meta key="keywords" name="keywords" content={keywords} /> : null}
          <link key="canonical" rel="canonical" href={canonicalUrl} />
          {alternates.length ? (
            <>
              {/* Add alternate for current locale */}
              <link
                key={`alternate-${locale}`}
                rel="alternate"
                hrefLang={locale}
                href={buildSiteUrl(slug, locale, ABSOLUTE_WITH_TRAILING_SLASH)}
              />
              {/* Add alternates for other locales */}
              {alternates.map((alternate) => (
                <link
                  key={`alternate-${alternate.locale}`}
                  rel="alternate"
                  hrefLang={alternate.locale}
                  href={buildSiteUrl(alternate.slug, alternate.locale, ABSOLUTE_WITH_TRAILING_SLASH)}
                />
              ))}
              {/* Add alternate for default locale */}
              <link
                key="alternate-x-default"
                rel="alternate"
                hrefLang="x-default"
                href={buildSiteUrl(
                  alternates.find((a) => a.locale === DEFAULT_LOCALE)?.slug ?? slug,
                  DEFAULT_LOCALE,
                  ABSOLUTE_WITH_TRAILING_SLASH,
                )}
              />
            </>
          ) : null}
        </>
      ) : (
        // No index meta tags
        <meta key="robots" name="robots" content="noindex" />
      )}

      {/* Open Graph meta tags */}
      <meta key="og:title" property="og:title" content={title} />
      {description ? <meta key="og:description" property="og:description" content={description} /> : null}
      <meta key="og:type" property="og:type" content={openGraphType} />
      <meta key="og:url" property="og:url" content={canonicalUrl} />
      {locale !== 'en' ? <meta key="og:locale" property="og:locale" content={locale} /> : null}
      {image?.url && (
        <>
          <meta
            key="og:image"
            property="og:image"
            content={imageAdapter?.loader({ src: image.url, width: 1200, height: 630 }) ?? image.url}
          />
          <meta key="og:image:width" property="og:image:width" content="1200" />
          <meta key="og:image:height" property="og:image:height" content="630" />
        </>
      )}
      {author ? <meta name="author" property="article:author" content={author} /> : null}
      {publishedDate ? (
        <meta key="published_time" name="published_time" property="article:published_time" content={publishedDate} />
      ) : null}
    </Head>
  )
}
