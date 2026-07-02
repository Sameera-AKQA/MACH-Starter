import { getTranslations } from 'next-intl/server'
import { Fragment } from 'react'

import { LinkData } from '@repo/core/types'

import ChevronHorizontal from '@repo/ui/components/atoms/icons/chevron-horizontal/ChevronHorizontal'
import Link from '@repo/ui/components/atoms/link/Link'

export type BreadcrumbsProps = {
  parents: LinkData[]
}

const Breadcrumbs = async ({ parents }: BreadcrumbsProps): Promise<JSX.Element> => {
  const directParentIndex = parents.length - 1

  if (parents.length === 0) {
    return <></>
  }

  const formatMessage = await getTranslations()
  const directParent = parents[directParentIndex]
  const mobileBackLinkLabel = formatMessage('breadcrumbBackLink', { page: directParent.title })

  return (
    <div className="mb-6 flex">
      <div key={directParent.title} className="flex items-center md:hidden">
        <ChevronHorizontal />
        <Link key={directParent.title} intent="breadcrumbs" href={directParent.href}>
          {mobileBackLinkLabel}
        </Link>
      </div>
      <div className="hidden items-center md:flex">
        {parents.map((pageDetails, index) => {
          return (
            <Fragment key={index}>
              <Link href={pageDetails.href} intent="breadcrumbs">
                {pageDetails.title}
              </Link>
              <ChevronHorizontal direction="right" className="h-2.5 w-1.5 last-of-type:hidden" />
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}

export default Breadcrumbs
