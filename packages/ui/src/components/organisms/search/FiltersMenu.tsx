'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { useRefinementList, UseRefinementListProps } from 'react-instantsearch'

export interface FiltersMenuProps extends UseRefinementListProps {
  title: string
  refinementList?: {
    [attribute: string]: string[]
  }
}

const FiltersMenu = (props: FiltersMenuProps): JSX.Element => {
  const { title, refinementList, attribute, limit, showMore, showMoreLimit, transformItems, operator = 'or' } = props
  const formatMessage = useTranslations()
  const { items, refine } = useRefinementList({
    attribute,
    limit,
    showMore,
    showMoreLimit,
    transformItems,
    operator,
  })

  if (items.length < 1) {
    return <></>
  }

  return (
    <div className="border-grey-200 mb-6 rounded-md border px-5 py-5">
      <p className="mb-6 text-sm font-bold uppercase">{title}</p>
      <ul className="flex flex-wrap">
        {items.map((item) => {
          const isSelected =
            refinementList && refinementList[attribute] && refinementList[attribute].includes(item.value)
          const label = attribute === 'type' ? formatMessage(item.label) : item.label
          return (
            <li
              key={label}
              className={clsx(
                'mr-4 mb-4 w-fit cursor-pointer rounded-md px-2.5 py-0.5 text-xs',
                isSelected && 'bg-grey-300',
                !isSelected && 'bg-grey-100',
              )}
              onClick={() => refine(item.value)}
            >
              {label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default FiltersMenu
