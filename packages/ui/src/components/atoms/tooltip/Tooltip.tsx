import clsx from 'clsx'
import { ReactNode } from 'react'

export interface TooltipProps {
  visible?: boolean
  position: 'top' | 'bottom' | 'left' | 'right'
  children: ReactNode
}

export default function Tooltip({ visible = false, position = 'top', children }: TooltipProps): JSX.Element {
  return (
    <div
      role="tooltip"
      className={clsx(
        'tooltip absolute z-10 block whitespace-pre rounded-lg bg-grey-900 py-2 px-3 text-sm font-medium text-white shadow-sm dark:bg-grey-700',
        'transition-opacity duration-200 ease-in-out',
        visible ? 'block opacity-90' : 'hidden opacity-0',
        position === 'top' && '-top-4 left-1/2 -translate-y-full -translate-x-1/2',
        position === 'bottom' && '-bottom-4 left-1/2 translate-y-full -translate-x-1/2',
        position === 'left' && '-left-4 top-1/2 -translate-x-full -translate-y-1/2',
        position === 'right' && '-right-4 top-1/2 translate-x-full -translate-y-1/2',
      )}
    >
      {children}
      <TooltipArrow position={position} />
    </div>
  )
}

type ArrowTransforms = Partial<Record<TooltipProps['position'], string>>

const arrowTransforms: ArrowTransforms = {
  bottom: 'rotate(180 50 50)',
  left: 'rotate(-90 50 50)',
  right: 'rotate(90 50 50)',
}

function TooltipArrow({ position, className }: Pick<TooltipProps, 'position'> & { className?: string }) {
  return (
    <svg
      className={clsx(
        'absolute h-3 w-3 transform',
        position === 'top' && '-bottom-3 left-1/2 -translate-x-1/2',
        position === 'bottom' && '-top-3 left-1/2 -translate-x-1/2',
        position === 'left' && '-right-3 top-1/2 -translate-y-1/2',
        position === 'right' && '-left-3 top-1/2 -translate-y-1/2',
        className,
      )}
      viewBox="0 0 100 100"
    >
      <g transform={arrowTransforms[position]}>
        <path d="M 0 0 H 100 L 50 50 Z" className="fill-grey-900" />
      </g>
    </svg>
  )
}
