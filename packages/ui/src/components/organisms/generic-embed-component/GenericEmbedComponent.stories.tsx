import { Meta, StoryObj } from '@storybook/react'

import GenericEmbedComponent from './GenericEmbedComponent'

const meta: Meta<typeof GenericEmbedComponent> = {
  title: 'organisms/GenericEmbedComponent',
  component: GenericEmbedComponent,
}

export default meta

type Story = StoryObj<typeof GenericEmbedComponent>

export const Default: Story = {
  args: {
    heading: 'Sample Generic Embed Component',
    url: 'https://www.akqa.com/',
  },
}
