import { Meta, StoryObj } from '@storybook/react'

import GoogleMap from './GoogleMap'
import { CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE, NO_LOCATIONS, SINGLE_CATEGORY_EXAMPLE } from './GoogleMap.example'

const meta: Meta<typeof GoogleMap> = {
  title: 'molecules/GoogleMap',
  component: GoogleMap,
}

export default meta

type Story = StoryObj<typeof GoogleMap>

export const Default: Story = {
  args: {
    ...SINGLE_CATEGORY_EXAMPLE,
  },
}

export const Clustering: Story = {
  args: {
    ...CLUSTERING_AND_MULTI_CATEGORY_EXAMPLE,
  },
}

export const WithoutLocations: Story = {
  args: {
    ...NO_LOCATIONS,
  },
}

export const LazyLoading: Story = {
  args: {
    ...SINGLE_CATEGORY_EXAMPLE,
  },

  decorators: [
    (Story) => (
      <div style={{ paddingTop: '120vh' }}>
        <Story />
      </div>
    ),
  ],
}
