import clsx from 'clsx'
import { ChangeEventHandler, forwardRef } from 'react'

import { InputField } from './Form.types'

export interface InputProps extends InputField {
  checked?: boolean
  disabled?: boolean
  onChange?: ChangeEventHandler<HTMLInputElement>
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { id, name, label, type = 'text', className = '', placeholder, onChange, disabled, value, checked, ...props },
    ref,
  ) => {
    if (type === 'checkbox' && onChange) {
      return (
        <p className={`flex items-center ${disabled ? '' : ' cursor-pointer'}`}>
          <input
            id={id}
            type="checkbox"
            value={value}
            onChange={onChange}
            checked={checked}
            disabled={disabled}
            className="disabled:opacity-4 mr-4 h-8 w-8 cursor-pointer 
            border-none text-primary-500 outline outline-1 outline-black ring-1 ring-black 
            ring-offset-black checked:outline-primary-500
            checked:ring-primary-500 hover:text-primary-800 hover:outline-primary-500 hover:ring-offset-primary-500  hover:checked:outline-primary-800 
             hover:checked:ring-offset-primary-800 focus:outline-white focus:ring-white 
             focus:ring-offset-primary-500 disabled:pointer-events-none"
          />
          <label htmlFor={id} className={`text-l w-full ${disabled ? ' opacity-4 pointer-events-none' : ''}`}>
            {label}
          </label>
        </p>
      )
    } else if (type === 'radio') {
      return (
        <label key={value}>
          <input
            id={id}
            ref={ref}
            name={name}
            type={type}
            aria-label={label}
            onChange={onChange}
            disabled={disabled}
            className={clsx('', className)}
            value={value}
            {...props}
          />{' '}
          {value}
        </label>
      )
    }
    return (
      <input
        id={id}
        ref={ref}
        name={name}
        type={type}
        aria-label={label}
        placeholder={placeholder}
        onChange={onChange}
        disabled={disabled}
        autoComplete="off"
        className={clsx('block w-full rounded-lg border border-grey-200 px-4 py-3 placeholder-grey-600', className)}
        {...props}
      />
    )
  },
)

Input.displayName = 'Input'

export default Input
