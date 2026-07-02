import { useCallback, useEffect, useState } from 'react'
import { UseRefinementListProps, useInstantSearch, useRefinementList } from 'react-instantsearch'

import { Category } from '@repo/core/types'

import MultiSelect from '@repo/ui/components/atoms/multi-select/MultiSelect'
import { MultiSelectOption } from '@repo/ui/components/atoms/multi-select/MultiSelect.types'

export interface MenuProps extends UseRefinementListProps {
  title: string
  refinementList?: {
    [attribute: string]: string[]
  }
  allOptions: Category[]
  selectAllTitle?: string
  className?: string
}

const FiltersMultiMenu = ({
  attribute,
  limit,
  showMore,
  showMoreLimit,
  selectAllTitle = 'All',
  title,
  refinementList: selectedItems,
  className = '',
  transformItems,
  operator = 'or',
  allOptions,
}: MenuProps): JSX.Element => {
  const { items: availableItems } = useRefinementList({
    attribute,
    limit,
    showMore,
    showMoreLimit,
    transformItems,
    operator,
  })
  const { setIndexUiState } = useInstantSearch()

  const refineBatch = useCallback(
    (options: MultiSelectOption[]) =>
      setIndexUiState((prevUiState) => ({
        ...prevUiState,
        refinementList: {
          ...prevUiState.refinementList,
          [attribute]: options.map((o) => o.title),
        },
      })),
    [setIndexUiState, attribute],
  )
  const [options, setOptions] = useState<MultiSelectOption[]>([])

  useEffect(() => {
    /* only empty selectedItems from Algolia says it is an initial state */
    if (!selectedItems && availableItems.length) {
      const options = allOptions.map((o) => {
        const disabled = !availableItems.find((i) => i.label === o.title && i.count > 0)
        return {
          ...o,
          disabled,
          checked: !disabled,
        }
      })

      /* to set all selected options to Algolia */
      refineBatch(options)
      setOptions(options)
    }
  }, [availableItems, allOptions, selectedItems, refineBatch])

  return (
    <MultiSelect
      onSelect={refineBatch}
      options={options}
      className={className}
      selectAllTitle={selectAllTitle}
      title={title}
    />
  )
}

export default FiltersMultiMenu
