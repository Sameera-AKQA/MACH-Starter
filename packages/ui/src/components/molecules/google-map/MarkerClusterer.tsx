import { MarkerClusterer as GoogleMarkerClusterer } from '@googlemaps/markerclusterer'
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps'
import { ReactNode, useEffect, useRef, useState } from 'react'

import MarkerClusterRenderer, { MarkerClusterRendererOptions } from './MarkerClusterRenderer'

interface MarkerClustererRenderProps {
  clusterer: GoogleMarkerClusterer
  infoWindow?: google.maps.InfoWindow
}

interface MarkerClusterProps extends MarkerClusterRendererOptions {
  children: (props: MarkerClustererRenderProps) => ReactNode
}

export default function MarkerClusterer({ children, markerColor, textColor }: MarkerClusterProps): JSX.Element {
  const [clusterer, setClusterer] = useState<GoogleMarkerClusterer>()
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null)
  const map = useMap()

  const { InfoWindow } = useMapsLibrary('maps') || {}

  const infoWindow = infoWindowRef.current

  useEffect(() => {
    if (InfoWindow) {
      infoWindowRef.current = new InfoWindow({
        disableAutoPan: false,
        maxWidth: 300,
      })
    }
  }, [InfoWindow])

  useEffect(() => {
    const newClusterer = new GoogleMarkerClusterer({
      map,
      renderer: new MarkerClusterRenderer({ markerColor, textColor }),
      onClusterClick: (_event, cluster) => {
        infoWindow?.close()
        if (cluster.bounds) {
          map?.fitBounds(cluster.bounds)
        }
      },
    })
    setClusterer(newClusterer)
    return () => {
      newClusterer.setMap(null)
    }
  }, [map, infoWindow, markerColor, textColor])

  return <>{clusterer ? children({ clusterer, infoWindow: infoWindow ?? undefined }) : null}</>
}
