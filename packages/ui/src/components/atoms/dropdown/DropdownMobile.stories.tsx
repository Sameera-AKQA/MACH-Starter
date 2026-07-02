import { Meta, StoryObj } from '@storybook/react'

import DropdownMobile from './DropdownMobile'

const meta: Meta<typeof DropdownMobile> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/dropdown/DropdownMobile',
  component: DropdownMobile,
}

export default meta

type Story = StoryObj<typeof DropdownMobile>

export const Default: Story = {
  args: {
    options: [
      { key: 'en', value: 'English' },
      { key: 'es', value: 'Spanish' },
    ],
    defaultSelectedOption: { key: 'en', value: 'English' },
  },
}
