export interface CloseButtonProps {
  className?: string
  /** On Click handler */
  onClick?: () => void
}

const CloseButton = ({ className = 'w-6 h-6', onClick }: CloseButtonProps): JSX.Element => {
  return (
    <button type="button" onClick={onClick} className={className}>
      <svg aria-label="Close" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 18L18 6L6 18ZM6 6L18 18L6 6Z" fill="#111928" />
        <path
          d="M6 6L18 18M6 18L18 6L6 18Z"
          stroke="#111928"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default CloseButton
