import { Meta, StoryObj } from '@storybook/react'

import LanguageSelector from './LanguageSelector'

const meta: Meta<typeof LanguageSelector> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/LanguageSelector',
  component: LanguageSelector,
}

export default meta

type Story = StoryObj<typeof LanguageSelector>

export const Default: Story = {
  args: {
    alignEnd: false,
    languageOptions: [
      { key: 'en', value: 'English' },
      { key: 'de', value: 'Deutsch' },
    ],
  },
}
