import { Meta, StoryObj } from '@storybook/react'

import Footer from './Footer'
import { localizedFooterDataExample } from './Footer.example'

const meta: Meta<typeof Footer> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'organisms/Footer',
  component: Footer,
}

export default meta

type Story = StoryObj<typeof Footer>

export const English: Story = {
  args: {
    ...localizedFooterDataExample['en'],
    locale: 'en',
  },
}

export const Spanish: Story = {
  args: {
    ...localizedFooterDataExample['es'],
    locale: 'es',
  },

  parameters: {
    locale: 'es',
  },
}
