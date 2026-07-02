import { cva, cx, VariantProps } from 'class-variance-authority'
import { ElementType } from 'react'

const headingStyles = cva('break-words', {
  variants: {
    size: {
      '6xl': 'mb-4 text-5xl font-medium sm:text-6xl sm:leading-tight',
      '5xl': 'mb-4 text-4xl font-medium sm:text-5xl sm:leading-tight',
      '4xl': 'mb-4 text-3xl font-medium sm:text-4xl sm:leading-tight',
      '3xl': 'mb-4 text-3xl font-medium',
      '2xl': 'mb-4 text-2xl font-medium',
      xl: 'mb-6 text-xl font-semibold',
      lg: 'text-lg font-semibold',
      subheading: 'text-xl',
    },
  },
})

type HeadingIntent = NonNullable<VariantProps<typeof headingStyles>['size']>
const defaultElements: Partial<Record<HeadingIntent, ElementType>> = {
  subheading: 'p',
}

export interface HeadingProps extends VariantProps<typeof headingStyles>, React.HTMLAttributes<HTMLElement> {
  /** An id for the HTML element. */
  id?: string
  /** Heading content */
  children: React.ReactNode
  /** The type of HTML element to use. */
  as?: ElementType | false
  isFirstComponent?: boolean
  /** Optional class (for margin adjustment) */
  className?: string
}

export default function Heading({
  id,
  size: intent,
  children,
  as,
  isFirstComponent = false,
  className,
  ...rest
}: HeadingProps): JSX.Element {
  const Component = isFirstComponent ? 'h1' : as || (intent && defaultElements[intent]) || 'h2'
  return (
    <Component id={id} className={cx(headingStyles({ size: intent }), className)} {...rest}>
      {children}
    </Component>
  )
}
