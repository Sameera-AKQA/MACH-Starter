import { Meta, StoryObj } from '@storybook/react'

import Dropdown from './Dropdown'

const meta: Meta<typeof Dropdown> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/dropdown/Dropdown',
  component: Dropdown,
}

export default meta

type Story = StoryObj<typeof Dropdown>

export const Default: Story = {
  args: {
    options: [
      { key: 'key1', value: 'value A' },
      { key: 'key2', value: 'value B' },
      { key: 'key3', value: 'value C' },
      { key: 'key4', value: 'value D' },
    ],
    defaultSelectedOption: { key: 'key1', value: 'value A' },
  },
}
