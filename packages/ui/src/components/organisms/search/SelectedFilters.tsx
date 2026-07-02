import { useCurrentRefinements, UseCurrentRefinementsProps } from 'react-instantsearch'

import CloseButton from '@repo/ui/components/atoms/icons/close-button/CloseButton'

function SelectedFilters(props: UseCurrentRefinementsProps): JSX.Element {
  const { items } = useCurrentRefinements(props)

  if (items.length < 1) {
    return <></>
  }

  return (
    <ul className="flex flex-wrap">
      {items.map((item) => {
        return item.refinements.map((refinement) => {
          return (
            <li
              key={refinement.label}
              className="mr-4 mb-4 flex w-fit cursor-pointer items-center rounded-md bg-grey-300 px-2.5 py-0.5 text-xs"
              onClick={() => item.refine(refinement)}
            >
              {refinement.label} <CloseButton className="ml-1 h-3 w-3" />
            </li>
          )
        })
      })}
    </ul>
  )
}

export default SelectedFilters
