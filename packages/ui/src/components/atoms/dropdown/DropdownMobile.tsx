'use client'

import { useState } from 'react'

import { DropdownOption } from './Dropdown.types'

export interface MobileDropdownProps {
  /** Options for dropdown in key-value format*/
  options: DropdownOption[]
  /** The default selected option */
  defaultSelectedOption: DropdownOption
  /** On Selection change */
  onChange: (option: DropdownOption) => void
}

const DropdownMobile = ({ options, defaultSelectedOption, onChange }: MobileDropdownProps): JSX.Element => {
  const [selectedKey, setSelectedKey] = useState(defaultSelectedOption.key)

  const handleChange = (event: React.FormEvent<HTMLSelectElement>) => {
    const currentKey: string = event.currentTarget.value
    let selectedOption = options.find((o) => o.key === currentKey)
    if (typeof selectedOption === 'undefined') selectedOption = options[0]
    setSelectedKey(selectedOption.key)
    onChange(selectedOption)
  }

  return (
    <select
      aria-label="Select"
      className="cursor-pointer bg-transparent outline-none"
      value={selectedKey}
      onChange={handleChange}
    >
      {options.map((option, index) => {
        return (
          <option key={`${option.key}-${index}`} value={option.key}>
            {option.value}
          </option>
        )
      })}
    </select>
  )
}

export default DropdownMobile
