import { Meta, StoryObj } from '@storybook/react'

import {
  CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE,
  SINGLE_CATEGORY_EXAMPLE,
  WHOLE_WORLD_EXAMPLE,
} from '@repo/ui/components/molecules/google-map/GoogleMap.example'

import InteractiveMap from './InteractiveMap'

const meta: Meta<typeof InteractiveMap> = {
  title: 'organisms/InteractiveMap',
  component: InteractiveMap,
}

export default meta

type Story = StoryObj<typeof InteractiveMap>

export const Default: Story = {
  args: {
    title: 'Standard example with multiple categories',
    ...CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE,
  },
}

export const WithAllLocationsOption: Story = {
  args: {
    title: 'Standard example with multiple categories and all locations option',
    allLocationsLabel: 'All locations',
    ...CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE,
  },
}

export const SingleCategory: Story = {
  args: {
    title: 'Example with single category (filters hidden)',
    ...SINGLE_CATEGORY_EXAMPLE,
  },
}

export const WholeWorld: Story = {
  args: {
    title: 'Example covering the whole world (minimum zoom level)',
    ...WHOLE_WORLD_EXAMPLE,
  },
}
