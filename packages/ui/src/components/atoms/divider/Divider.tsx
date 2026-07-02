import clsx, { ClassValue } from 'clsx'

export interface DividerProps {
  id?: string
  className?: ClassValue
}

const Divider = ({ id, className }: DividerProps): JSX.Element => (
  <hr id={id} className={clsx('border-b-1 h-0 border-grey-200', className)} />
)

export default Divider
