import { CMS_BRANCH } from '@repo/core/config/environment'
import { ImageAdapter, OptimizeImageArgs } from '@repo/core/types'
import { formatImageSrc, isSvg } from '@repo/core/utils/images'

const contentstackRasterImageRegex = /^https:\/\/(images\.contentstack\.io|eu-images\.contentstack\.com).*(?<!\.svg)$/
const canOptimizeImage = (src: string): boolean => {
  return contentstackRasterImageRegex.test(src)
}

const getBranchParams = (src: string, params?: URLSearchParams): URLSearchParams => {
  const paramsWithBranch = params ?? new URLSearchParams()
  if (CMS_BRANCH && !src.includes(`branch=${CMS_BRANCH}`)) {
    paramsWithBranch.append('branch', CMS_BRANCH)
  }

  return paramsWithBranch
}

function loader({ src, width, height, quality }: OptimizeImageArgs): string {
  if (!canOptimizeImage(src)) {
    return src
  }

  const params = new URLSearchParams({
    format: 'pjpg',
    auto: 'webp',
    width: width.toString(),
    quality: (quality ?? 75).toString(),
  })

  if (height) {
    params.append('height', height.toString())
    params.append('fit', 'crop')
  }

  return formatImageSrc(src, getBranchParams(src, params))
}

const constructSvgPath = (src: string): string => {
  if (!isSvg(src)) return src

  const params = getBranchParams(src)
  return formatImageSrc(src, params)
}

export const imageAdapter: ImageAdapter = {
  canOptimizeImage,
  loader,
  constructSvgPath,
}
