import { MarkerClusterer } from '@googlemaps/markerclusterer'
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps'
import { useEffect } from 'react'

import { MapLocation } from '@repo/core/types'

import Link from '@repo/ui/components/atoms/link/Link'

import Marker from './Marker'

interface MarkersProps {
  locations: MapLocation[]
  clusterer?: MarkerClusterer
  infoWindow?: google.maps.InfoWindow
  shouldDisplayWindow?: boolean
}

const Markers = ({
  locations,
  clusterer,
  infoWindow,
  shouldDisplayWindow = true,
}: MarkersProps): JSX.Element | null => {
  const map = useMap()
  const { LatLngBounds } = useMapsLibrary('core') || {}

  useEffect(() => {
    if (locations.length && map && LatLngBounds) {
      const bounds = new LatLngBounds()
      locations.forEach(({ position }) => bounds.extend(position))
      map.fitBounds(bounds)
    }
  }, [LatLngBounds, locations, map])

  if (!map) return null
  return (
    <>
      {locations.map((location, i) => (
        <Marker
          key={`${location.position.lat},${location.position.lng}-${i}`}
          map={map}
          infoWindow={infoWindow}
          clusterer={clusterer}
          {...location}
        >
          {shouldDisplayWindow ? (
            <div className="flex flex-col items-start space-y-2 p-2 text-base">
              <h3 className="text-lg font-medium">{location.title}</h3>
              {location.body && <p className="whitespace-pre-line">{location.body}</p>}
              <p className="text-sm text-grey-500">{location.category?.title}</p>
              {location.category?.link?.href && (
                <Link intent="cta" href={location.category?.link.href} className="pb-0.5" fontSizeOverride="text-base">
                  {location.linkTitle || location.category?.link.title}
                </Link>
              )}
            </div>
          ) : undefined}
        </Marker>
      ))}
    </>
  )
}

export default Markers
