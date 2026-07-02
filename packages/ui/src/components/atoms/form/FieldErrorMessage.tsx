export interface FieldErrorMessageProps {
  message: string
}

const FieldErrorMessage = ({ message }: FieldErrorMessageProps): JSX.Element => {
  return <p className="mt-2 text-red-500">{message}</p>
}

export default FieldErrorMessage
