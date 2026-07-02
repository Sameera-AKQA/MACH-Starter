import { ErrorMessage } from '@hookform/error-message'
import clsx from 'clsx'
import { DeepMap, FieldError, get, Path, RegisterOptions, UseFormRegister } from 'react-hook-form'

import FieldErrorMessage from '@repo/ui/components/atoms/form/FieldErrorMessage'
import Input, { InputProps } from '@repo/ui/components/atoms/form/Input'

export type FormInputProps<TFormValues extends Record<string, unknown>> = {
  name: Path<TFormValues>
  rules?: RegisterOptions
  register?: UseFormRegister<TFormValues>
  errors?: Partial<DeepMap<TFormValues, FieldError>>
} & Omit<InputProps, 'name'>

export const FormInput = <TFormValues extends Record<string, unknown>>({
  name,
  register,
  rules,
  errors,
  className,
  ...props
}: FormInputProps<TFormValues>): JSX.Element => {
  const errorMessages = get(errors, name) as FieldError | undefined
  const hasError = !!(errors && errorMessages)

  return (
    <>
      <Input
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
