'use client'

import { useMemo, useState } from 'react'

import { Category, InteractiveMapProps } from '@repo/core/types'
import { groupBy } from '@repo/core/utils/array'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import GoogleMap from '@repo/ui/components/molecules/google-map/GoogleMap'
import MapFilterList from '@repo/ui/components/molecules/map-filter-list/MapFilterList'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export default function InteractiveMap({
  mapId,
  title,
  allLocationsLabel,
  locations,
  isFirstComponent,
  previewDetails,
}: InteractiveMapProps): JSX.Element {
  const groupedLocations = useMemo(() => groupBy(locations, (location) => location.category.id), [locations])
  const categories = useMemo(() => [...groupedLocations.values()].map(([{ category }]) => category), [groupedLocations])
  const [selectedCategory, setSelectedCategory] = useState<Category>()
  const filteredLocations = (selectedCategory && groupedLocations.get(selectedCategory.id)) ?? locations

  return (
    <section className="mb-20 lg:mb-24">
      <Heading size="6xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
        {title}
      </Heading>
      <div className="lg:justify-stretch mt-8 flex flex-col-reverse lg:mt-12 lg:flex-row">
        <GoogleMap mapId={mapId} locations={filteredLocations} />
        {categories.length > 1 ? (
          <div className="mb-8 lg:mb-0 lg:ml-4 lg:w-80 xl:w-96">
            <MapFilterList
              items={categories}
              selectedItem={selectedCategory}
              onSelectItem={(category) => setSelectedCategory(category)}
              includeAllLocationsOption={!!allLocationsLabel}
              allLocationsLabel={allLocationsLabel}
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}
