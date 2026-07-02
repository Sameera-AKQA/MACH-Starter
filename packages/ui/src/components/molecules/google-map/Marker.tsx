import { MarkerClusterer } from '@googlemaps/markerclusterer'
import { AdvancedMarker, AdvancedMarkerProps, useAdvancedMarkerRef } from '@vis.gl/react-google-maps'
import { ReactElement, useCallback, useEffect } from 'react'

import { renderToStringInBrowser } from '@repo/ui/utils/rendering'

interface MarkerProps extends AdvancedMarkerProps {
  map: google.maps.Map
  infoWindow?: google.maps.InfoWindow
  clusterer?: MarkerClusterer
  color?: string
  children?: ReactElement
}

export default function Marker({
  map,
  clusterer,
  infoWindow,
  color = '#F00',
  children,
  ...options
}: MarkerProps): JSX.Element {
  const [markerRef, marker] = useAdvancedMarkerRef()

  const handleMarkerClick = useCallback(async () => {
    if (!children) return
    const html = await renderToStringInBrowser(children)
    infoWindow?.setContent(html)
    infoWindow?.open({
      anchor: marker,
      map,
      shouldFocus: false,
    })
  }, [children, infoWindow, map, marker])

  useEffect(() => {
    if (!marker || !clusterer) return
    clusterer.addMarker(marker)
    // remove marker from map on unmount
    return () => {
      clusterer?.removeMarker(marker)
      infoWindow?.close()
    }
  }, [clusterer, infoWindow, marker])

  return (
    <AdvancedMarker
      position={options.position}
      ref={markerRef}
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      onClick={handleMarkerClick}
    >
      <svg
        fill="none"
        width="37"
        height="46"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#fff"
        stroke-weight="1.8"
        viewBox="0 0 21 22"
      >
        <path
          d="M 4.791 2.673 C 9.571 -2.285 17.73 -0.016 19.48 6.758 C 20.291 9.902 19.426 13.256 17.208 15.558 L 11 22 L 4.791 15.558 C 1.363 12 1.363 6.232 4.791 2.673 Z M 11 11.719 C 12.931 11.719 14.139 9.549 13.172 7.814 C 12.723 7.009 11.897 6.512 11 6.512 C 9.068 6.512 7.861 8.682 8.828 10.417 C 9.276 11.223 10.103 11.719 11 11.719 Z"
          fill={color}
        />
      </svg>
    </AdvancedMarker>
  )
}
