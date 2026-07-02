import { Meta, StoryObj } from '@storybook/react'

import { EnquiryFormData } from '@repo/core/types'

import FormContainer from './FormContainer'
import EnquiryForm from './forms/EnquiryForm'
import { Default } from './forms/EnquiryForm.stories'

const meta: Meta<typeof FormContainer> = {
  title: 'organisms/Form/FormContainer',
  component: FormContainer,
}

export default meta

type Story = StoryObj<typeof FormContainer>

export const WithTitle: Story = {
  args: {
    title: 'Optional Title',
    description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta obcaecati vitae temporibus commodi harum dolores natus veniam cumque ipsum sunt.`,
    children: <EnquiryForm {...(Default.args as EnquiryFormData)} />,
  },
}

export const WithoutTitle: Story = {
  args: {
    ...WithTitle.args,
    title: undefined,
  },
}
