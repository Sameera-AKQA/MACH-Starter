import clsx from 'clsx'

export interface MapFilterButtonProps {
  title: string
  isActive?: boolean
  onClick(): void
}

export default function MapFilterButton({ title, isActive, onClick }: MapFilterButtonProps): JSX.Element {
  return (
    <button
      type="button"
      className={clsx(
        'flex flex-row items-baseline rounded-md px-3.5 py-1.5 text-left leading-normal lg:w-full lg:rounded-none lg:px-4 lg:py-6',
      )}
      onClick={onClick}
    >
      <MapFilterIcon pathClassName={isActive ? 'fill-grey-900' : 'fill-grey-300'} />
      <span className="ml-1">{title}</span>
    </button>
  )
}

function MapFilterIcon({ pathClassName = '' }) {
  return (
    <span className="flex-shrink-0">
      <svg
        className="-mb-0.5 h-4 w-4 lg:-mb-1.5 lg:h-6 lg:w-6"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <path
          className={pathClassName}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.06 4.86a8.4 8.4 0 0 1 11.88 11.88L12 22.68l-5.94-5.94a8.4 8.4 0 0 1 0-11.88ZM12 13.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z"
        />
      </svg>
    </span>
  )
}
