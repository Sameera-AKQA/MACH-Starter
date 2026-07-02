import { Meta, StoryObj } from '@storybook/react'

import MultiSelect from './MultiSelect'

const meta: Meta<typeof MultiSelect> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/multi-select/MultiSelect',
  component: MultiSelect,
}

export default meta

type Story = StoryObj<typeof MultiSelect>

export const Default: Story = {
  args: {
    options: [
      { key: 'en', title: 'English', id: 'en' },
      { key: 'es', title: 'Spanish', id: 'es' },
    ],
  },
}
