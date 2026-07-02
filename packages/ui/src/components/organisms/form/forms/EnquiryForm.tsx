'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { EMAIL_PATTERN, INPUT_MAXLENGTH, TEXTAREA_MAXLENGTH, TEXTAREA_ROWS } from '@repo/core/constants/validation'
import { EnquiryFormData, EnquiryFormSchema, FormStates } from '@repo/core/types'

import Alert from '@repo/ui/components/atoms/alert/Alert'
import Button from '@repo/ui/components/atoms/button/Button'
import { FormInput } from '@repo/ui/components/molecules/form/FormInput'
import { FormTextArea } from '@repo/ui/components/molecules/form/FormTextArea'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const EnquiryForm = ({
  nameField,
  emailField,
  messageField,
  primaryButtonText,
  successMessage,
  errorMessage,
  previewDetails,
  onSubmit,
}: EnquiryFormData): JSX.Element => {
  const {
    register,
    handleSubmit,
    formState: { touchedFields, isSubmitSuccessful, errors, isSubmitting },
    reset,
  } = useForm<EnquiryFormSchema>({
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  const [submissionStatus, setSubmissionStatus] = useState('' as FormStates)

  const alertMessage = submissionStatus === FormStates.success ? successMessage : errorMessage

  const formatMessage = useTranslations()

  const formSubmit: SubmitHandler<EnquiryFormSchema> = async (data: EnquiryFormSchema) => {
    try {
      onSubmit &&
        (await onSubmit(data).then(
          () => {
            setSubmissionStatus(FormStates.success)
            reset() // reset to default values
          },
          () => {
            setSubmissionStatus(FormStates.error)
          },
        ))
    } catch (err) {
      console.warn(err)
      setSubmissionStatus(FormStates.error)
    }
  }

  const showAlert = (): boolean => {
    if (!isSubmitting) {
      if (
        (isSubmitSuccessful && submissionStatus === FormStates.success && Object.keys(touchedFields).length === 0) ||
        (isSubmitSuccessful && submissionStatus === FormStates.error)
      ) {
        return true
      }
    }
    return false
  }

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <form onSubmit={handleSubmit(formSubmit)} noValidate>
      {showAlert() && <Alert className="mb-6" message={alertMessage} intent={submissionStatus} />}
      <div className="mb-8">
        <FormInput<EnquiryFormSchema>
          id="enquiryName"
          type="text"
          name="name"
          label={nameField.label}
          placeholder={nameField.placeholder}
          register={register}
          rules={{
            required: {
              value: true,
              message: formatMessage('requiredValidationError', { field: nameField.label }),
            },
            maxLength: {
              value: INPUT_MAXLENGTH,
              message: formatMessage('patternValidationError', { field: nameField.label, max: INPUT_MAXLENGTH }),
            },
          }}
          errors={errors}
          {...getPreviewEditTags(nameField.previewDetails, 'placeholder')}
        />
      </div>
      <div className="mb-8">
        <FormInput<EnquiryFormSchema>
          id="enquiryEmail"
          type="email"
          name="email"
          label={emailField.label}
          placeholder={emailField.placeholder}
          register={register}
          rules={{
            required: {
              value: true,
              message: formatMessage('requiredValidationError', { field: emailField.label }),
            },
            pattern: {
              value: EMAIL_PATTERN,
              message: formatMessage('patternValidationError', { field: emailField.label }),
            },
          }}
          errors={errors}
          {...getPreviewEditTags(emailField.previewDetails, 'placeholder')}
        />
      </div>
      <div className="mb-8">
        <FormTextArea<EnquiryFormSchema>
          id="enquiryMessage"
          name="message"
          label={messageField.label}
          placeholder={messageField.placeholder}
          rows={TEXTAREA_ROWS}
          register={register}
          rules={{
            required: {
              value: true,
              message: formatMessage('requiredValidationError', { field: messageField.label }),
            },
            maxLength: {
              value: TEXTAREA_MAXLENGTH,
              message: formatMessage('maxLengthValidationError', {
                field: messageField.label,
                max: TEXTAREA_MAXLENGTH,
              }),
            },
          }}
          errors={errors}
          {...getPreviewEditTags(messageField.previewDetails, 'placeholder')}
        />
      </div>
      <Button
        className="disabled:opacity-75"
        disabled={isSubmitting}
        type="submit"
        intent="form"
        {...getPreviewEditTags(previewDetails, 'primaryButtonText')}
      >
        {primaryButtonText}
      </Button>
    </form>
  )
}

export default EnquiryForm
