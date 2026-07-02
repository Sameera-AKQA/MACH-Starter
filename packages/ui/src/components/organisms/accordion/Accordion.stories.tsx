import { Meta, StoryObj } from '@storybook/react'

import Accordion from './Accordion'
import { ACCORDION_ITEM_NODE_EXAMPLE } from './AccordionBody.example'

const meta: Meta<typeof Accordion> = {
  title: 'organisms/Accordion',
  component: Accordion,
}

export default meta

type Story = StoryObj<typeof Accordion>

export const Blue: Story = {
  args: {
    title: 'FAQs',
    items: [
      {
        heading: 'What is Lorem Ipsum?',
        body: ACCORDION_ITEM_NODE_EXAMPLE,
      },
      {
        heading: 'Where does it come from?',
        body: ACCORDION_ITEM_NODE_EXAMPLE,
      },
      {
        heading: 'Why do we use it?',
        body: ACCORDION_ITEM_NODE_EXAMPLE,
      },
      {
        heading: 'Where can I get some? ',
        body: ACCORDION_ITEM_NODE_EXAMPLE,
      },
    ],
  },
}

export const White: Story = {
  args: {
    ...Blue.args,
  },
}

export const WithoutTitle: Story = {
  args: {
    ...Blue.args,
    title: undefined,
  },
}
