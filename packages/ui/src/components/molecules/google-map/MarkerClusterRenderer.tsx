import { Cluster, Renderer } from '@googlemaps/markerclusterer'

import { base64Encode } from '@repo/core/utils/string'

export interface MarkerClusterRendererOptions {
  markerColor?: string
  textColor?: string
}

export default class MarkerClusterRenderer implements Renderer {
  markerIconUrl!: string
  textColor!: string

  constructor({ markerColor, textColor }: MarkerClusterRendererOptions = {}) {
    const markerIcon = `
     <svg fill="${
       markerColor || 'white'
     }" width="60" height="60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
       <circle cx="120" cy="120" opacity=".9" r="70" />
       <circle cx="120" cy="120" opacity=".6" r="90" />
       <circle cx="120" cy="120" opacity=".3" r="110" />
       <circle cx="120" cy="120" opacity=".1" r="130" />
     </svg>
     `
    this.markerIconUrl = `data:image/svg+xml;base64,${base64Encode(markerIcon.trim())}`
    this.textColor = textColor || 'black'
  }

  render({ position, count }: Cluster): google.maps.marker.AdvancedMarkerElement {
    // AdvancedMarkerElement content prop only accepts HTMLElement
    // it does not accept React Node / React Elements
    const imgElement = document.createElement('img')
    imgElement.src = this.markerIconUrl

    const label = document.createElement('p')
    label.className = 'font-sans text-base absolute text-center top-0 left-0 w-full h-full content-center'
    label.textContent = count.toString()

    const pinElement = document.createElement('div')
    pinElement.style.color = this.textColor
    pinElement.className = 'relative top-7'
    pinElement.appendChild(imgElement)
    pinElement.appendChild(label)

    const marker = new google.maps.marker.AdvancedMarkerElement({
      position,
      content: pinElement,
      // adjust zIndex to be above other markers
      zIndex: 1000 + count,
    })
    return marker
  }
}
