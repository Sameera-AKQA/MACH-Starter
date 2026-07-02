'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

import ChevronVertical from '../icons/chevron-vertical/ChevronVertical'

export interface DropdownWrapperProps {
  className?: string
  labelClassName?: string
  staticLabel?: string
  label: string
  children: ReactNode
}

function DropdownWrapper({
  className = '',
  labelClassName = '',
  staticLabel,
  label,
  children,
}: DropdownWrapperProps): JSX.Element {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const onBodyClick = (event: MouseEvent) => {
      // check if element that was clicked is inside of ref'd component
      // if so no action is required from this event listener so exit
      if (
        typeof dropdownRef?.current !== 'undefined' &&
        typeof event?.target !== 'undefined' &&
        dropdownRef.current?.contains(event.target as Node)
      ) {
        return
      }
      // collapse
      setExpanded(false)
    }
    // add event listener
    document.body.addEventListener('click', onBodyClick)
    // CLEANUP
    // remove event listener
    return () => {
      document.body.removeEventListener('click', onBodyClick)
    }
  }, [])
  const toggleChevron = () => {
    setExpanded((previous) => !previous)
  }

  const handleDropdownKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    handleKeyDown(event, () => toggleChevron())
  }

  return (
    <div className={`flex w-fit items-center font-mono ${className}`}>
      {staticLabel && <span className="mr-2">{staticLabel} </span>}

      <div ref={dropdownRef} className="relative w-fit">
        <div
          tabIndex={0}
          onClick={toggleChevron}
          onKeyDown={handleDropdownKeyDown}
          className={`flex w-fit cursor-pointer items-center ${labelClassName}`}
          aria-haspopup="listbox"
        >
          <p className="mr-1">{label}</p>
          <ChevronVertical expanded={expanded} />
        </div>
        {expanded && children}
      </div>
    </div>
  )
}

export function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>, callback: () => void): void {
  switch (event?.key) {
    case ' ':
    case 'SpaceBar':
    case 'Enter':
      event.preventDefault()
      callback()
      break
    default:
      break
  }
}

export default DropdownWrapper
