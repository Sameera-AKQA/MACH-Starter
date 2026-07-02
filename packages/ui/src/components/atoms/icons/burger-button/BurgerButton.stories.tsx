import { Meta, StoryObj } from '@storybook/react'

import BurgerButton from './BurgerButton'

const meta: Meta<typeof BurgerButton> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'atoms/icons/BurgerButton',
  component: BurgerButton,
}

export default meta

type Story = StoryObj<typeof BurgerButton>

export const Default: Story = {
  args: {},
}
