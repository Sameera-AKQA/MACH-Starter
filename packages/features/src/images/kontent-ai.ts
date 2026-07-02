import { ImageAdapter, OptimizeImageArgs } from '@repo/core/types'
import { formatImageSrc } from '@repo/core/utils/images'

const kontentRasterImageRegex = /^https:\/\/assets-us-01\.kc-usercontent\.com.*(?<!\.svg)$/
const canOptimizeImage = (src: string): boolean => {
  return kontentRasterImageRegex.test(src)
}

const loader = ({ src, width, height, quality }: OptimizeImageArgs): string => {
  if (!canOptimizeImage(src)) {
    return src
  }

  const params = new URLSearchParams({
    auto: 'format',
    fm: 'pjpg',
    w: width.toString(),
    q: (quality ?? 75).toString(),
  })

  if (height) {
    params.append('h', height.toString())
    params.append('fit', 'crop')
  }

  return formatImageSrc(src, params)
}

const constructSvgPath = (src: string): string => {
  return src
}

export const imageAdapter: ImageAdapter = {
  canOptimizeImage,
  loader,
  constructSvgPath,
}
