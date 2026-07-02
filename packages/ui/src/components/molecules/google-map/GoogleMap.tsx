'use client'

import { Map, MapProps } from '@vis.gl/react-google-maps'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

import { MapLocation } from '@repo/core/types'

import LoadingIndicator from '@repo/ui/components/atoms/loading-indicator/LoadingIndicator'

import MarkerClusterer from './MarkerClusterer'
import Markers from './Markers'
import clusterColors from './clusterColors.json'

const GoogleMapLoader = dynamic(() => import('./GoogleMapLoader'), {
  ssr: false,
})

const DEFAULT_CLUSTER_ACCENT = 'blue'

const DEFAULT_ZOOM_AND_CENTER: Pick<MapProps, 'defaultZoom' | 'defaultCenter'> = {
  defaultZoom: 1,
  defaultCenter: { lat: -24.95178232731397, lng: 134.01817755129863 },
}

const ABSOLUTE_MIN_ZOOM = 1
const DEFAULT_MIN_ZOOM = 1
const DEFAULT_MAX_ZOOM = 16
const DEFAULT_MAP_ID = 'GOOGLE-MAP'

export interface GoogleMapProps {
  locations: MapLocation[]
  mapId?: string
  clusterMarkerColor?: string
  clusterTextColor?: string
  minZoom?: number
  maxZoom?: number
  shouldDisplayWindow?: boolean
}

export default function GoogleMap({
  mapId,
  locations,
  clusterMarkerColor = clusterColors.background[DEFAULT_CLUSTER_ACCENT],
  clusterTextColor = clusterColors.text[DEFAULT_CLUSTER_ACCENT],
  minZoom = DEFAULT_MIN_ZOOM,
  maxZoom = DEFAULT_MAX_ZOOM,
  shouldDisplayWindow = true,
}: GoogleMapProps): JSX.Element {
  const { ref: setInViewRef, inView } = useInView({ fallbackInView: true })
  const ref = useRef<HTMLDivElement | null>(null)
  // Ensure we don't get grey bars due to zooming out too far initially
  const [effectiveMinZoom, setEffectiveMinZoom] = useState(minZoom)

  const mapOptions = !locations.length
    ? DEFAULT_ZOOM_AND_CENTER
    : {
        defaultZoom: 17,
        defaultCenter: locations[0].position,
      }
  const rendererOptions = {
    markerColor: clusterMarkerColor,
    textColor: clusterTextColor,
  }

  const width = ref.current?.clientWidth
  const height = ref.current?.clientHeight

  useEffect(() => {
    if (width && height) {
      if (width >= 600 && width / height <= 1.2) {
        setEffectiveMinZoom(Math.max(minZoom, 2))
      }
    }
  }, [width, height, minZoom])

  function applyRef(element: HTMLDivElement | null) {
    ref.current = element
    setInViewRef(element)
  }

  const id = mapId || DEFAULT_MAP_ID

  return (
    <div ref={applyRef} className="relative h-map w-full bg-grey-50 lg:h-map-lg">
      {inView ? (
        <GoogleMapLoader>
          <Map
            {...mapOptions}
            id={id}
            mapId={id}
            minZoom={Math.max(effectiveMinZoom, ABSOLUTE_MIN_ZOOM)}
            maxZoom={maxZoom}
            zoomControl={true}
            mapTypeControl={false}
            streetViewControl={false}
            keyboardShortcuts={false}
            clickableIcons={false}
          >
            <MarkerClusterer key="clusterer" {...rendererOptions}>
              {({ clusterer, infoWindow }) => (
                <Markers
                  infoWindow={infoWindow}
                  clusterer={clusterer}
                  locations={locations}
                  shouldDisplayWindow={shouldDisplayWindow}
                />
              )}
            </MarkerClusterer>
          </Map>
        </GoogleMapLoader>
      ) : (
        <LoadingIndicator className="absolute inset-0" />
      )}
    </div>
  )
}
