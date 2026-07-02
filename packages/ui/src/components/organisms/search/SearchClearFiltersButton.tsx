import { useClearRefinements } from 'react-instantsearch'

import Button from '@repo/ui/components/atoms/button/Button'

export function SearchClearFiltersButton(): JSX.Element {
  /* the empty attributes allow to clear all possible filters */
  const { refine } = useClearRefinements({
    excludedAttributes: [],
  })

  return (
    <Button className="pl-0" onClick={refine}>
      Clear filters
    </Button>
  )
}

export default SearchClearFiltersButton
