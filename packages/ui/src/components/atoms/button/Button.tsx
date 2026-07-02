import { cva, cx, VariantProps } from 'class-variance-authority'
import { MouseEventHandler, ReactNode } from 'react'

const buttonStyles = cva(undefined, {
  variants: {
    intent: {
      default: ['bg-white px-3 py-1 text-grey-900'],
      form: ['rounded-lg bg-brightblue px-5 py-3.5 font-bold text-white'],
    },
  },
  defaultVariants: {
    intent: 'default',
  },
})

export interface ButtonProps extends VariantProps<typeof buttonStyles> {
  className?: string
  type?: 'button' | 'submit' | 'reset'
  /** Button content */
  children: ReactNode
  onClick?: MouseEventHandler
  ariaLabel?: string
  disabled?: boolean
}

const Button = ({
  intent = 'default',
  type = 'button',
  onClick,
  children,
  className,
  ariaLabel,
  disabled = false,
  ...rest
}: ButtonProps): JSX.Element => {
  return (
    <button
      className={cx(buttonStyles({ intent }), className)}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
