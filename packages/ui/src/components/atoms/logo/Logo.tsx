import { ImageData } from '@repo/core/types'

import Image from '@repo/ui/components/atoms/image/Image'

const Logo = (props: ImageData): JSX.Element => {
  return (
    <div className="w-52" style={props.width ? { aspectRatio: `${props.width} / ${props.height}` } : {}}>
      <Image className="h-full w-full" {...props} />
    </div>
  )
}

export default Logo
