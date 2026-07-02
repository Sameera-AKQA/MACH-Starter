'use client'

import clsx from 'clsx'
import NextImage, { ImageLoaderProps, ImageProps as NextImageProps } from 'next/image'
import { CSSProperties } from 'react'

import { ImageData } from '@repo/core/types'
import { isSvg } from '@repo/core/utils/images'

import { useImageContext } from '@repo/ui/contexts/ImageContext'

export type ImageProps = Omit<ImageData, 'contentType'> & {
  /* HTML element ID */
  id?: string
  /* Support for height & width via className, apply for all types of images */
  className?: string
  /* className applied for svg images only */
  svgClassName?: string
  quality?: NextImageProps['quality']
  /* Specifies image sizes for different page layouts */
  layout?: 'fill' | 'fixed' | 'intrinsic' | 'responsive'
  sizes?: NextImageProps['sizes']
  objectFit?: CSSProperties['objectFit']
  objectPosition?: CSSProperties['objectPosition']
  priority?: boolean
  maxHeight?: number
}

const Image = (props: ImageProps): JSX.Element => {
  const { sizes: imageContextSizes, imageAdapter } = useImageContext()
  const { id, url, alt, className = '', width, height, svgClassName = '' } = props

  if (url && isSvg(url)) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        id={id}
        src={imageAdapter?.constructSvgPath(url) ?? url}
        alt={alt}
        title={alt}
        className={clsx(className, svgClassName)}
        width={width}
        height={height}
      />
    )
  }

  const {
    sizes,
    quality,
    layout = 'fill',
    objectFit = layout === 'fill' ? 'cover' : undefined,
    objectPosition,
    priority,
    maxHeight,
  } = props

  const isLayoutFill = layout === 'fill'
  const imageStyle: CSSProperties = {
    objectFit,
    objectPosition,
  }

  if (layout === 'responsive') {
    imageStyle.width = '100%'
    imageStyle.height = 'auto'
  } else if (layout === 'intrinsic') {
    imageStyle.maxWidth = '100%'
    imageStyle.height = 'auto'
  }

  const loader = imageAdapter
    ? ({ src, width, quality }: ImageLoaderProps) => {
        return imageAdapter.loader({ src, width, quality, height: maxHeight })
      }
    : ({ src }: ImageLoaderProps) => src

  return url ? (
    <div id={id} className={clsx(!className?.includes('absolute') && `relative`, className)}>
      <NextImage
        loader={loader}
        unoptimized={!imageAdapter || !imageAdapter.canOptimizeImage(url)}
        src={url}
        alt={alt}
        title={alt}
        sizes={sizes ?? imageContextSizes}
        quality={quality}
        style={imageStyle}
        priority={priority}
        {...(isLayoutFill ? { fill: true as const } : { width: width ?? 1, height: height ?? 1 })}
      />
    </div>
  ) : (
    <></>
  )
}

export default Image
