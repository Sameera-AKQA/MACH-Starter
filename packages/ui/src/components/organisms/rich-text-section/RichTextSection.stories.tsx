import { Meta, StoryObj } from '@storybook/react'

import RichTextSection from './RichTextSection'
import { LOTS_OF_TEXT, RANDOM_LANDSCAPE_IMAGE, RANDOM_PORTRAIT_IMAGE, SHORT_TEXT } from './RichTextSection.example'

const meta: Meta<typeof RichTextSection> = {
  title: 'organisms/RichTextSection',
  component: RichTextSection,
}

export default meta

type Story = StoryObj<typeof RichTextSection>

export const Default: Story = {
  args: {
    node: SHORT_TEXT,
    image: RANDOM_LANDSCAPE_IMAGE,
    imageAlignment: 'right',
  },
}

export const PortraitImage: Story = {
  args: {
    node: LOTS_OF_TEXT,
    image: RANDOM_PORTRAIT_IMAGE,
    imageAlignment: 'right',
  },
}

export const LeftImage: Story = {
  args: {
    node: LOTS_OF_TEXT,
    image: RANDOM_LANDSCAPE_IMAGE,
    imageAlignment: 'left',
  },
}

export const WithoutImage: Story = {
  args: {
    node: LOTS_OF_TEXT,
  },
}
