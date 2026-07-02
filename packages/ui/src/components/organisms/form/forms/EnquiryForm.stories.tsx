import { Meta, StoryObj } from '@storybook/react'

import { EnquiryFormSchema } from '@repo/core/types'

import EnquiryForm from './EnquiryForm'

const meta: Meta<typeof EnquiryForm> = {
  title: 'organisms/Form/Forms/EnquiryForm',
  component: EnquiryForm,
}

export default meta

type Story = StoryObj<typeof EnquiryForm>

export const Default: Story = {
  args: {
    nameField: {
      label: 'Your Name Label',
      placeholder: 'Your Name Placeholder',
    },
    emailField: {
      label: 'Your Email Label',
      placeholder: 'Your Email Placeholder',
    },
    messageField: {
      label: 'Your Message Label',
      placeholder: 'Your Message Placeholder',
    },
    primaryButtonText: 'Share Feedback',
    successMessage: 'Your request is submitted successfully.',
    errorMessage: `Sorry the request doesn't went through. Please try again.`,
    onSubmit: async (data: EnquiryFormSchema) => {
      console.log('form submitted', data)
      return Promise.resolve()
    },
  },
}

export const Spanish: Story = {
  args: {
    nameField: {
      label: 'Su nombre Label',
      placeholder: 'Su nombre Placeholder',
    },
    emailField: {
      label: 'Su correo electrónico Label',
      placeholder: 'Su correo electrónico Placeholder',
    },
    messageField: {
      label: 'Su mensaje Label',
      placeholder: 'Su mensaje Placeholder',
    },
    primaryButtonText: 'Compartir comentarios',
    successMessage: 'Su solicitud se envió con éxito.',
    errorMessage: `Lo sentimos, la solicitud no fue procesada. Inténtelo de nuevo.`,
    onSubmit: async (data: EnquiryFormSchema) => {
      console.log('form submitted', data)
      return Promise.reject()
    },
  },

  parameters: {
    locale: 'es',
  },
}
