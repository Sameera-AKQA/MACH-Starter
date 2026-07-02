'use client'

import { useMapsLibrary } from '@vis.gl/react-google-maps'
import { ContextObject, ElementObject } from 'custom-element'
import debounce from 'lodash/debounce'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { IS_PRODUCTION } from '@repo/core/config/environment'

import FieldErrorMessage from '@repo/ui/components/atoms/form/FieldErrorMessage'
import { FormInput } from '@repo/ui/components/molecules/form/FormInput'
import GoogleMap from '@repo/ui/components/molecules/google-map/GoogleMap'
import GoogleMapLoader from '@repo/ui/components/molecules/google-map/GoogleMapLoader'

interface CustomElementProps {
  element: ElementObject
  context: ContextObject
}

type LocationFormSchema = {
  address?: string
  customError?: string
}

export default function Page(): JSX.Element {
  const [props, setProps] = useState<CustomElementProps | undefined>(undefined)

  useEffect(() => {
    if (global.CustomElement) {
      global.CustomElement.init((element, context) => {
        setProps({ element, context })
      })
      global.CustomElement.setHeight(450)
    }
  }, [])

  if (!props) {
    return <></>
  }

  return (
    <GoogleMapLoader>
      <LocationForm {...props} />
    </GoogleMapLoader>
  )
}

function LocationForm({ element }: CustomElementProps): JSX.Element {
  const [suggestions, setSuggestions] = useState<google.maps.GeocoderResult[]>([])
  const [coordinates, setCoordinates] = useState<google.maps.LatLngLiteral | undefined>(undefined)

  const geocoderRef = useRef<google.maps.Geocoder | null>(null)
  const {
    register,
    formState: { errors, isDirty },
    setValue,
    setError,
    clearErrors,
    reset,
  } = useForm<LocationFormSchema>({
    mode: 'all',
    defaultValues: {
      address: '',
    },
  })

  const { Geocoder } = useMapsLibrary('geocoding') || {}

  const getGeocoder = useCallback(() => {
    if (Geocoder && !geocoderRef.current) {
      geocoderRef.current = new Geocoder()
    }
    return geocoderRef.current
  }, [Geocoder])

  const handleCoordinatesInputUpdate = useCallback(
    async ({ lat, lng }: google.maps.LatLngLiteral) => {
      const geocoder = getGeocoder()

      if (!lat || !lng) return
      try {
        const { results } = (await geocoder?.geocode({ location: { lat, lng } })) || {}

        if (results && results.length > 0) {
          const address = results[0].formatted_address
          reset({
            address,
          })

          setCoordinates({ lat, lng })
          return address
        }
      } catch (error) {
        console.error('Error on getting address from coordinates:', error)
      }
    },
    [getGeocoder, reset],
  )

  // Initialize form with existing value from custom element
  useEffect(() => {
    if (element.value && !coordinates && Geocoder) {
      const [initLat, initLng] = element.value.replaceAll(' ', '').split(',')
      const lat = Number(initLat)
      const lng = Number(initLng)
      void handleCoordinatesInputUpdate({ lat, lng })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element.value, Geocoder, handleCoordinatesInputUpdate])

  useEffect(() => {
    if (isDirty && !suggestions.length && !coordinates) {
      setError('customError', {
        type: 'manual',
        message: 'Please enter an address and select a location from the address suggestions.',
      })
    }
  }, [isDirty, suggestions.length, coordinates, setError])

  const handleAddressInputUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newAddress = e.target.value
    if (newAddress.length < 5) {
      return
    }

    getGeocoder()
      ?.geocode({ address: newAddress }, (results, status) => {
        if (status === google.maps.GeocoderStatus.OK && results && results.length > 0) {
          setSuggestions(results)
          return
        }

        if (status !== google.maps.GeocoderStatus.ZERO_RESULTS && !IS_PRODUCTION) {
          console.error('Error on getting address from address:', results)
        }

        return
        // ignore .then and .catch as it will be handled in geocode callback
      })
      .then(() => {})
      .catch((_error) => {})
  }

  const handleSuggestionClick = (suggestion: google.maps.GeocoderResult) => {
    setSuggestions([])
    const { lat: getLat, lng: getLng } = suggestion.geometry.location
    const lat = getLat()
    const lng = getLng()

    setValue('address', suggestion.formatted_address)
    setCoordinates({ lat, lng })
    clearErrors('customError')

    CustomElement.setValue(`${lat}, ${lng}`)
  }

  const debouncedAddressInputUpdate = debounce(
    (e: React.ChangeEvent<HTMLInputElement>) => handleAddressInputUpdate(e),
    1000,
    {
      leading: false,
      trailing: true,
    },
  )

  const locations = coordinates
    ? [
        {
          title: '',
          category: {
            id: '',
            key: '',
            title: '',
          },
          position: { lat: coordinates.lat, lng: coordinates.lng },
        },
      ]
    : []

  return (
    <>
      <form className="w-full space-y-4 mb-2">
        <div className="max-w-screen-md">
          <FormInput<LocationFormSchema>
            id="address"
            type="text"
            name="address"
            label="Address"
            placeholder="Enter an address here..."
            register={register}
            disabled={element.disabled}
            rules={{
              required: {
                value: true,
                message: 'Please enter a valid address',
              },
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                // reset the value of the custom element immediately on input change
                CustomElement.setValue('')
                setSuggestions([])
                setCoordinates(undefined)
                debouncedAddressInputUpdate(e)
              },
            }}
            errors={errors}
            className="w-full disabled:bg-transparent"
          />
          {errors.customError?.message && <FieldErrorMessage message={errors.customError?.message} />}
          <div className="relative">
            {suggestions.length > 0 && (
              <div className="border z-10 bg-white w-full border-grey-200 rounded-lg divide-y divide-grey-200 absolute top-0">
                {suggestions.map((suggestion) => (
                  <button
                    className="py-3 px-4 font-semibold w-full text-left"
                    key={suggestion.place_id}
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <p>{suggestion.formatted_address}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <GoogleMap locations={locations} shouldDisplayWindow={false} />
        <div className="flex flex-row gap-2 text-sm text-grey-600 mb-3">
          <p>Current coordinates:</p>
          {coordinates && (
            <p>
              {coordinates?.lat}, {coordinates?.lng}
            </p>
          )}
        </div>
      </form>
    </>
  )
}
