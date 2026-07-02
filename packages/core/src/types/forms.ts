import { BaseComponentProps } from './page-component'
import { WithPreviewDetails } from './preview'

export interface BaseFormData {
  primaryButtonText: string
  successMessage: string
  errorMessage: string
}

export interface FormFieldData extends WithPreviewDetails {
  label: string
  placeholder: string
}

export type EnquiryFormSchema = {
  name: string
  email: string
  message: string
}

export interface EnquiryFormData extends BaseFormData, WithPreviewDetails {
  nameField: FormFieldData
  emailField: FormFieldData
  messageField: FormFieldData
  onSubmit(data: EnquiryFormSchema): Promise<void>
}

export interface EnquiryFormProps extends BaseComponentProps {
  title?: string
  description: string
  formData: EnquiryFormData
}

export enum FormStates {
  success = 'success',
  error = 'error',
}
