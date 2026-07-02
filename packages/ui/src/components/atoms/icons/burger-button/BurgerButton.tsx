export interface BurgerButtonProps {
  /** On Click handler */
  onClick: () => void
}

const BurgerButton = ({ onClick }: BurgerButtonProps): JSX.Element => {
  return (
    <button type="button" onClick={onClick}>
      <svg aria-label="Menu" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M3.33334 15H16.6667M3.33334 5H16.6667H3.33334ZM3.33334 10H16.6667H3.33334Z"
          stroke="#111928"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default BurgerButton
