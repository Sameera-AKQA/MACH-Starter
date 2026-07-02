import { Meta, StoryObj } from '@storybook/react'

import ContactDetails from './ContactDetails'

const meta: Meta<typeof ContactDetails> = {
  title: 'organisms/ContactDetails',
  component: ContactDetails,
}

export default meta

type Story = StoryObj<typeof ContactDetails>

export const Default: Story = {
  args: {
    socialHeading: 'Connect with us on social',
    socialItems: [
      {
        href: 'https://facebook.com/fontawesome',
        title: 'Connect on Facebook',
        type: 'facebook',
      },
      {
        href: 'https://twitter.com/fontawesome',
        title: 'Connect on Twitter',
        type: 'twitter',
      },
      {
        href: 'https://linkedin.com/fontawesome',
        title: 'Connect on LinkedIn',
        type: 'linkedin',
      },
    ],
    addressHeading: 'Drop us a line',
    address: 'AKQA Content Starter\nLevel 11/380 St Kilda Rd\nMelbourne, Australia 3008',
    email: 'hello@akqa.com',
  },
}

export const Spanish: Story = {
  args: {
    socialHeading: 'Conéctate con nosotros en las redes sociales',
    socialItems: [
      {
        href: 'https://facebook.com/fontawesome',
        title: 'Conectar en Facebook',
        type: 'facebook',
      },
      {
        href: 'https://twitter.com/fontawesome',
        title: 'Conectar en Twitter',
        type: 'twitter',
      },
      {
        href: 'https://linkedin.com/fontawesome',
        title: 'Conectar en LinkedIn',
        type: 'linkedin',
      },
    ],
    addressHeading: 'Escríbanos',
    address: 'AKQA Content Starter\nLevel 11/380 St Kilda Rd\nMelbourne, Australia 3008',
    email: 'hello@akqa.com',
  },
}
