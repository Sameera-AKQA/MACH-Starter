import { Meta, StoryObj } from '@storybook/react'

import Paging from './Paging'

const meta: Meta<typeof Paging> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'molecules/Paging',
  component: Paging,
}

export default meta

type Story = StoryObj<typeof Paging>

export const Default: Story = {
  args: {
    pageCount: 5,
    pageNumber: 2,
    getUrl: (pageNumber: number) => `/${pageNumber}`,
  },
}
