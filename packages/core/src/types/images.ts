// Note: should be the same as `ImageLoaderProps` from `@next/image`
interface ImageLoaderProps {
  src: string
  width: number
  quality?: number
}

export interface OptimizeImageArgs extends ImageLoaderProps {
  height?: number
}

export type ImageAdapter = Readonly<{
  canOptimizeImage(src: string): boolean
  loader(args: OptimizeImageArgs): string
  constructSvgPath(src: string): string
}>
