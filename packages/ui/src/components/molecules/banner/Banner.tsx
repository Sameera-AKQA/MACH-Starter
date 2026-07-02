import clsx from 'clsx'

import { BannerProps } from '@repo/core/types'

import StatusIcon from '@repo/ui/components/atoms/icons/status-icons/StatusIcon'
import RichText from '@repo/ui/components/molecules/rich-text/RichText'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const Banner = ({ type, body, previewDetails }: BannerProps): JSX.Element => {
  return (
    <div
      className={clsx(
        'mb-12 w-full rounded-md p-4 text-left flex items-center',
        type === 'success' && 'bg-green-100 text-green-900',
        type === 'info' && 'bg-grey-100 text-grey-900',
        type === 'warning' && 'bg-yellow-100 text-yellow-900',
        type === 'error' && 'bg-red-100 text-red-700',
      )}
    >
      <div className="mr-3">
        <StatusIcon type={type} />
      </div>
      <div className="-mb-4" {...getPreviewEditTags(previewDetails, 'body')}>
        <RichText node={body} />
      </div>
    </div>
  )
}

export default Banner
