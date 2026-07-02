'use client'

import { createContext, ReactNode, useContext } from 'react'

import { ImageAdapter } from '@repo/core/types'

interface ImageContextData {
  sizes: string
  imageAdapter?: ImageAdapter
}

const imageContext = createContext<ImageContextData>({ sizes: '100vw' })

export function useImageContext(): ImageContextData {
  return useContext(imageContext)
}

export type ImageContextProviderProps = Partial<ImageContextData> & { children: ReactNode }
export function ImageContextProvider({
  sizes = '100vw',
  imageAdapter,
  children,
}: ImageContextProviderProps): JSX.Element {
  return <imageContext.Provider value={{ sizes, imageAdapter }}>{children}</imageContext.Provider>
}
