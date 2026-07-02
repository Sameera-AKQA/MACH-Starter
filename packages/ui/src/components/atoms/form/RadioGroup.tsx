import { DeepRequired, FieldErrorsImpl, UseFormRegister, Path } from 'react-hook-form'

import FieldErrorMessage from '@repo/ui/components/atoms/form/FieldErrorMessage'

import Input from './Input'

type Props<T extends Record<string, unknown>> = {
  options: string[]
  fieldName: Path<T>
  register: UseFormRegister<T>
  errors: FieldErrorsImpl<DeepRequired<T>>
  isDisabled?: boolean
}

export const RadioGroup = <T extends Record<string, unknown>>({
  options,
  fieldName,
  register,
  errors,
  isDisabled,
}: Props<T>): React.ReactElement => {
  const errorMessage = errors[fieldName]?.message as string | undefined

  return (
    <>
      <div className="flex flex-col mt-[0.5rem]">
        {options.map((option) => (
          <Input
            key={option}
            id={option}
            label={option}
            placeholder={option}
            type="radio"
            value={option}
            disabled={isDisabled}
            {...register(fieldName)}
          />
        ))}
      </div>
      {errorMessage ? <FieldErrorMessage message={errorMessage} /> : null}
    </>
  )
}
