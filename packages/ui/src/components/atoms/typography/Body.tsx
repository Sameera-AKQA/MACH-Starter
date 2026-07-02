import clsx from 'clsx'
import { ReactNode } from 'react'

export type BodySize =
  | 'button'
  | 'caption'
  | 'numbered-caption'
  | 'label'
  | 'sm'
  | 'sm-bold'
  | 'md'
  | 'md-bold'
  | 'lg'
  | 'lg-responsive'
  | 'lg-bold'

interface BodyProps {
  /**An id for the HTML element.*/
  id?: string
  /**Body size variant*/
  size: BodySize
  /**Optional class (for margin adjustment)*/
  className?: string
  /**Body content*/
  children: ReactNode
}

/**
 * Primary UI component for Body text
 */
const Body = ({ id, size, children, className }: BodyProps): JSX.Element => {
  const classNames = clsx(
    size === 'button' && 'font-medium text-lg',
    size === 'caption' && 'font-normal text-sm ',
    size === 'numbered-caption' && 'text-4xl font-light',
    size === 'label' && 'font-bold text-xs uppercase',
    size === 'sm' && 'font-normal text-base',
    size === 'sm-bold' && 'font-medium text-base',
    size === 'md' && 'font-normal text-xl',
    size === 'md-bold' && 'font-bold text-xl',
    size === 'lg' && 'font-normal text-2xl',
    size === 'lg-responsive' && 'font-normal text-xl xl:text-2xl',
    size === 'lg-bold' && 'font-bold text-2xl',
    className,
  )
  return (
    <p className={classNames} id={id}>
      {children}
    </p>
  )
}

export default Body
