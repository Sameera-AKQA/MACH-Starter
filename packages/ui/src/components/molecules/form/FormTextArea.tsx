import { ErrorMessage } from '@hookform/error-message'
import clsx from 'clsx'
import { DeepMap, FieldError, FieldValues, get, Path, RegisterOptions, UseFormRegister } from 'react-hook-form'

import FieldErrorMessage from '@repo/ui/components/atoms/form/FieldErrorMessage'
import TextArea, { TextAreaProps } from '@repo/ui/components/atoms/form/TextArea'

export interface FormTextAreaProps<TFormValues extends FieldValues> extends TextAreaProps {
  name: Path<TFormValues>
  rules?: RegisterOptions
  register?: UseFormRegister<TFormValues>
  errors?: Partial<DeepMap<TFormValues, FieldError>>
}

export const FormTextArea = <TFormValues extends Record<string, unknown>>({
  name,
  register,
  rules,
  errors,
  className,
  ...props
}: FormTextAreaProps<TFormValues>): JSX.Element => {
  const errorMessages = get(errors, name) as FieldError | undefined
  const hasError = !!(errors && errorMessages)

  return (
    <>
      <TextArea
        name={name}
        aria-invalid={hasError}
        className={clsx(hasError && 'border-red-500', className)}
        {...props}
        {...(register && register(name, rules))}
      />
      <ErrorMessage
        errors={errors}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        name={name as any}
        render={({ message }) => <FieldErrorMessage message={message} />}
      />
    </>
  )
}
