'use client'

import clsx from 'clsx'
import { useState } from 'react'

import SelectedTick from '@repo/ui/components/atoms/icons/selected-tick/SelectedTick'

import { DropdownOption } from './Dropdown.types'
import DropdownWrapper, { handleKeyDown } from './DropdownWrapper'

export interface DropdownProps {
  /** Options for dropdown in key-value format*/
  options: DropdownOption[]
  /** The default selected option */
  defaultSelectedOption: DropdownOption
  /** On Selection change */
  onChange: (option: DropdownOption) => void
  /** Whether dropdown expands from right */
  alignEnd: boolean
}

interface OptionsProps {
  alignEnd: boolean
  options: DropdownOption[]
  selectedOption: DropdownOption
  onSelectOption: (key: string) => void
  handleKeyDown: (key: string) => (event: React.KeyboardEvent<HTMLDivElement>) => void
}

interface OptionProps {
  optionKey: string
  optionValue: string
  selected: boolean
  isLast: boolean
  onSelectOption: (key: string) => void
  handleKeyDown: (key: string) => (event: React.KeyboardEvent<HTMLDivElement>) => void
}

const Dropdown = ({ options, defaultSelectedOption, onChange, alignEnd }: DropdownProps): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState(defaultSelectedOption || options[0])

  const onSelectOption = (key: string) => {
    let selectedOption = options.find((o) => o.key === key)
    if (typeof selectedOption === 'undefined') selectedOption = options[0]
    setSelectedOption(selectedOption)
    onChange(selectedOption)
  }

  const handleOptionKeyDown = (key: string) => (event: React.KeyboardEvent<HTMLDivElement>) => {
    handleKeyDown(event, () => onSelectOption(key))
  }

  return (
    <DropdownWrapper label={selectedOption?.value}>
      <DropdownOptions
        alignEnd={alignEnd}
        options={options}
        selectedOption={selectedOption}
        onSelectOption={onSelectOption}
        handleKeyDown={handleOptionKeyDown}
      />
    </DropdownWrapper>
  )
}
const DropdownOptions = ({ options, selectedOption, onSelectOption, handleKeyDown, alignEnd }: OptionsProps) => {
  return (
    <>
      <div
        tabIndex={-1}
        role="listbox"
        aria-label="dropdownOptions"
        className={`absolute z-10 mt-5 flex w-56 flex-col items-start space-y-1 rounded-md bg-white shadow ${
          alignEnd ? 'right-0 -mr-6' : ''
        }`}
      >
        {options.map((option, index, options) => {
          return (
            <Option
              key={`${index}-${option.key}`}
              optionValue={option.value}
              optionKey={option.key}
              selected={option.key === selectedOption.key}
              isLast={index === options.length - 1}
              onSelectOption={onSelectOption}
              handleKeyDown={handleKeyDown}
            />
          )
        })}
      </div>
    </>
  )
}

const Option = ({ optionKey, optionValue, selected, isLast, onSelectOption, handleKeyDown }: OptionProps) => {
  return (
    <>
      <div
        tabIndex={0}
        role="option"
        aria-selected={selected}
        onKeyDown={handleKeyDown(optionKey)}
        onClick={() => onSelectOption(optionKey)}
        className={clsx(
          !isLast && 'border-b border-grey-200 ',
          'flex w-56 cursor-pointer items-center justify-between py-2 pl-4 pr-3',
        )}
      >
        <p className="w-44 hover:underline">{optionValue}</p>
        {selected && <SelectedTick />}
      </div>
    </>
  )
}

export default Dropdown
