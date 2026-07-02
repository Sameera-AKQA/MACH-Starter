'use client'

import { EnquiryFormData, EnquiryFormSchema, WithPreviewDetails } from '@repo/core/types'

import FormContainer from '@repo/ui/components/organisms/form/FormContainer'
import EnquiryForm from '@repo/ui/components/organisms/form/forms/EnquiryForm'

export interface ContactUsFormSectionProps extends WithPreviewDetails {
  title?: string
  description: string
  formData: Omit<EnquiryFormData, 'onSubmit'>
}

const ContactUsFormSection = ({
  title,
  description,
  formData,
  previewDetails,
}: ContactUsFormSectionProps): JSX.Element => {
  const onEnquirySubmit = async (data: EnquiryFormSchema): Promise<void> => {
    const response = await fetch('/api/forms/enquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error('Form submission failed')
    }
  }

  return (
    <FormContainer title={title} description={description} previewDetails={previewDetails}>
      <EnquiryForm {...formData} onSubmit={onEnquirySubmit} />
    </FormContainer>
  )
}

export default ContactUsFormSection
