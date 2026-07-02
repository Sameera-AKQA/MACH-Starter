import clsx from 'clsx'
import { forwardRef } from 'react'

import { InputField } from './Form.types'

export interface TextAreaProps extends InputField {
  rows: number
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ id, name, label, className = '', placeholder, rows, ...props }, ref) => {
    return (
      <>
        <textarea
          id={id}
          ref={ref}
          name={name}
          aria-label={label}
          placeholder={placeholder}
          rows={rows}
          autoComplete="off"
          className={clsx('block w-full rounded-lg border border-grey-200 px-4 py-3 placeholder-grey-600', className)}
          {...props}
        />
      </>
    )
  },
)

TextArea.displayName = 'TextArea'

export default TextArea
