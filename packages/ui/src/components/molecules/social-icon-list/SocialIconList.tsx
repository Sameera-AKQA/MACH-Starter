import { SocialLink } from '@repo/core/types'

import SocialIcon from '@repo/ui/components/atoms/social-icon/SocialIcon'

export type SocialIconListProps = {
  items: SocialLink[]
}

const SocialIconList = ({ items }: SocialIconListProps): JSX.Element | null => {
  return items.length > 0 ? (
    <div className="flex items-center space-x-4">
      {items.map((item, index) => {
        return <SocialIcon key={`${item.title}-${index}`} {...item} />
      })}
    </div>
  ) : null
}

export default SocialIconList
