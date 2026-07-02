import { ValidationRegex } from 'custom-element'
import { FieldErrors, RegisterOptions, UseFormRegister } from 'react-hook-form'

import { RadioGroup } from '@repo/ui/components/atoms/form/RadioGroup'
import { FormInput } from '@repo/ui/components/molecules/form/FormInput'

export type FormSchema = {
  uniqueField: string
}

type Props = {
  allowedValues?: string[]
  maxLength?: number
  validationRegex?: ValidationRegex
  register: UseFormRegister<FormSchema>
  errors: FieldErrors<FormSchema>
  isDisabled: boolean
}

/**
 * NOTE:
 * This component will render a text input or radio input, depending on the custom element set up
 * If the custom element is set up to only equal a certain value, a radio input will show that value (or a set of allowed values)
 */

export const SmartInput: React.FC<Props> = ({
  allowedValues,
  maxLength,
  validationRegex,
  register,
  errors,
  isDisabled,
}: Props) => {
  const rules: RegisterOptions<FormSchema> = {
    maxLength: maxLength
      ? { value: maxLength, message: `Value is too long. It must be ${maxLength} characters or less` }
      : undefined,
    pattern: validationRegex
      ? { value: new RegExp(validationRegex.regex), message: validationRegex.validationMessage }
      : undefined,
  }

  return (
    <div>
      {allowedValues ? (
        <div className="text-xl">
          <p>Please select a value:</p>
          <RadioGroup
            options={allowedValues}
            fieldName="uniqueField"
            register={register}
            errors={errors}
            isDisabled={isDisabled}
          />
        </div>
      ) : (
        <>
          <FormInput
            id="smart-input-text-input"
            name="uniqueField"
            label="Value"
            placeholder="Type your text here..."
            register={register}
            errors={errors}
            rules={rules}
            disabled={isDisabled}
          />
        </>
      )}
    </div>
  )
}
