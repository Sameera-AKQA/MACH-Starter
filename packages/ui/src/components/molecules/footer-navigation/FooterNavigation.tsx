import { MenuData } from '@repo/core/types'

import Link from '@repo/ui/components/atoms/link/Link'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export type FooterNavigationProps = {
  /** Collection of Navigaton Menu Groups*/
  menu: MenuData[]
}

const FooterNavigation = ({ menu }: FooterNavigationProps): JSX.Element => {
  return (
    <>
      <div className="grid grid-cols-2 gap-8 lg:grid-cols-8 lg:gap-16">
        {menu.map(({ title, items, previewDetails: menuPreviewDetails }, index) => {
          return (
            <div key={`${title}- ${index}`} className="overflow-hidden lg:col-span-2">
              <p
                className="text-sm font-[600] uppercase text-gray-900"
                {...getPreviewEditTags(menuPreviewDetails, 'title')}
              >
                {title}
              </p>
              <ul className="text-gray-900">
                {items.map(({ title, href, previewDetails: itemPreviewDetails }, index) => (
                  <li key={`${title}-${index}`} className="mt-4">
                    <Link intent="navigation" href={href} {...getPreviewEditTags(itemPreviewDetails, 'title')}>
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default FooterNavigation
