import { APIProvider } from '@vis.gl/react-google-maps'

import { GOOGLE_MAPS_API_KEY } from '@repo/core/config/environment'

interface GoogleMapLoaderProps {
  children: React.ReactNode
}

export default function GoogleMapLoader({ children }: GoogleMapLoaderProps): JSX.Element {
  return <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>{children}</APIProvider>
}
