import { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import MapFilterList, { MapFilterItem } from './MapFilterList'

const meta: Meta<typeof MapFilterList> = {
  title: 'molecules/MapFilterList',
  component: MapFilterList,
}

export default meta

const items: MapFilterItem[] = [
  {
    title: 'Australia',
  },
  {
    title: 'Canada',
  },
  {
    title: 'Chile',
  },
  { title: 'USA' },
]

export const Default: StoryFn = (): JSX.Element => {
  const [selectedItem, setSelectedItem] = useState<MapFilterItem>()

  return <MapFilterList items={items} selectedItem={selectedItem} onSelectItem={setSelectedItem} />
}

export const WithAllLocationsOption: StoryFn = (): JSX.Element => {
  const [selectedItem, setSelectedItem] = useState<MapFilterItem>()

  return (
    <MapFilterList
      items={items}
      selectedItem={selectedItem}
      onSelectItem={setSelectedItem}
      includeAllLocationsOption={true}
      allLocationsLabel="All locations"
    />
  )
}
