import { MenuItem } from '@repo/core/types'

import Link from '@repo/ui/components/atoms/link/Link'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export type HeaderNavigationProps = {
  /** Collection of Navigaton Menu Items*/
  menuItems: MenuItem[]
}

const HeaderNavigation = ({ menuItems }: HeaderNavigationProps): JSX.Element => {
  return (
    <>
      <ul className="flex items-center justify-around lg:space-x-4 xl:space-x-8 2xl:space-x-12">
        {menuItems.map((item, index) => {
          const { title, href, previewDetails: itemPreviewDetails } = item
          return (
            <li key={`${title}-${index}`}>
              <Link intent="badgeLink" href={href} {...getPreviewEditTags(itemPreviewDetails, 'title')}>
                {title}
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default HeaderNavigation
