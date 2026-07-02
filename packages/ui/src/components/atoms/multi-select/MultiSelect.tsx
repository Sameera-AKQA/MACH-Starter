'use client'

import clsx from 'clsx'
import { useCallback, useEffect, useState } from 'react'

import DropdownWrapper, { handleKeyDown } from '../dropdown/DropdownWrapper'
import Input from '../form/Input'
import { MultiSelectOption } from './MultiSelect.types'

export interface MultiSelectProps {
  options: MultiSelectOption[]
  selectAllTitle: string
  title: string
  className?: string
  onSelect: (options: MultiSelectOption[]) => void
}

interface OptionsProps {
  options: MultiSelectOption[]
  selectAllOption: MultiSelectOption
  onSelectOption: (key: string) => void
  className?: string
  handleKeyDown: (key: string) => (event: React.KeyboardEvent<HTMLDivElement>) => void
}

interface OptionProps {
  option: MultiSelectOption
  onSelectOption: (key: string) => void
  handleKeyDown: (key: string) => (event: React.KeyboardEvent<HTMLDivElement>) => void
}

const getSelectAll = (selectAllTitle: string) => ({
  id: 'all',
  key: 'all',
  title: selectAllTitle,
  checked: true,
  disabled: false,
})

const MultiSelect = ({
  options: originalOptions,
  selectAllTitle = 'All',
  title,
  className = '',
  onSelect,
}: MultiSelectProps): JSX.Element => {
  const [options, setOptions] = useState<MultiSelectOption[]>([...originalOptions])
  const [selectAllOption, setSelectAllOption] = useState<MultiSelectOption>(getSelectAll(selectAllTitle))
  const [selectedLabel, setSelectedLabel] = useState(selectAllTitle)

  const checkSelectAllOption = useCallback(
    (optionsToCheck: MultiSelectOption[]) => {
      const isAllAvailableOptionsSelected =
        optionsToCheck.every((o) => o.checked || o.disabled) && optionsToCheck.some((o) => !o.disabled)
      if (isAllAvailableOptionsSelected) {
        selectAllOption.checked = true
        setSelectAllOption(selectAllOption)
      }
    },
    [selectAllOption],
  )

  useEffect(() => {
    const newOptions = [...originalOptions]
    setOptions(newOptions)
    checkSelectAllOption(newOptions)
    setSelectedLabel(selectAllTitle)
  }, [originalOptions, selectAllTitle, checkSelectAllOption])

  const toggleOption = (option: MultiSelectOption) => (option.checked = !option.checked)

  const setLabel = () => {
    const selected = options.filter((o) => o.checked)
    if (selectAllOption.checked || !selected.length) {
      return setSelectedLabel(selectAllTitle)
    }
    const counterLabel = selected.length > 1 ? `(+${selected.length - 1} more)` : ''
    setSelectedLabel(`${selected[0].title} ${counterLabel}`)
  }

  const toggleSelectAll = () => {
    toggleOption(selectAllOption)
    setSelectAllOption(selectAllOption)
  }

  const selectFirst = () => {
    const option = options.find((o) => !o.disabled)
    if (option) {
      option.checked = true
    }
  }

  const selectOption = (key: string) => {
    const selectedOption = options.find((o) => o.key === key)
    /* if selectAllOption was clicked */
    if (!selectedOption) {
      toggleSelectAll()
      options.forEach((o) => {
        o.checked = selectAllOption.checked && !o.disabled
      })
      if (!selectAllOption.checked) selectFirst()
    } else {
      /* the last selected option will not be unchecked */
      if (selectedOption.checked) {
        const lastEnabled = options.filter((o) => o.disabled || !o.checked).length === options.length - 1
        if (lastEnabled) return
      }
      toggleOption(selectedOption)
      /* selectAllOption had been checked before */
      if (selectAllOption.checked) toggleSelectAll()
      /* select all option if everything is selected */
      checkSelectAllOption(options)
    }
    setOptions(options)
    setLabel()
    onSelect(options.filter((o) => o.checked))
  }

  const handleOptionKeyDown = (key: string) => (event: React.KeyboardEvent<HTMLDivElement>) => {
    handleKeyDown(event, () => selectOption(key))
  }

  const optionProps = { handleKeyDown: handleOptionKeyDown, options, selectAllOption, onSelectOption: selectOption }

  return (
    <>
      {/* the dropdown for desktop */}
      <DropdownWrapper
        labelClassName="border-b-2 border-primary-500"
        className={`hidden font-mono text-2xl font-medium md:flex ${className}`}
        staticLabel={title}
        label={selectedLabel}
      >
        <Options
          {...optionProps}
          className="max-h-84 absolute z-10 w-80 overflow-y-auto border border-black bg-white  py-3 px-6"
        />
      </DropdownWrapper>

      {/* the list for mobile */}
      <div className="mb-10 md:hidden">
        <p className="mb-6 font-mono text-2xl font-medium">{title} </p>
        <Options {...optionProps} />
      </div>
    </>
  )
}

const Options = ({ options, selectAllOption, onSelectOption, handleKeyDown, className = '' }: OptionsProps) => {
  return (
    <ul
      tabIndex={-1}
      role="listbox"
      aria-label="dropdownOptions"
      className={clsx(' mt-6 flex flex-col items-start space-y-1 ', className)}
    >
      {[selectAllOption, ...options].map((option) => (
        <li key={option.key}>
          <Option handleKeyDown={handleKeyDown} option={option} onSelectOption={onSelectOption} />
        </li>
      ))}
    </ul>
  )
}

const Option = ({ option: { key, title, checked, disabled }, onSelectOption, handleKeyDown }: OptionProps) => {
  return (
    <div
      tabIndex={0}
      role="option"
      aria-selected={checked}
      onKeyDown={handleKeyDown(key)}
      className="text-l my-3 w-full font-sans"
    >
      <Input
        id={key}
        value={key}
        name={key}
        type="checkbox"
        placeholder={title}
        label={title}
        checked={checked}
        disabled={disabled}
        onChange={(_) => onSelectOption(key)}
      />
    </div>
  )
}

export default MultiSelect
