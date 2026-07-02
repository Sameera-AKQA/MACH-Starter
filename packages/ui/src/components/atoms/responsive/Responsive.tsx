'use client'

import { useCallback, useEffect, useState } from 'react'

import screens from '@repo/ui/screens.json'

interface ScreenType {
  isTabletView: boolean
  isMobileView: boolean
  isDesktopView: boolean
  isXlView: boolean
}

export default interface ScreenConfig {
  [key: string]: number | string
}

const screenPixels = Object.fromEntries(
  Object.entries(screens).map(([key, value]) => [key, parseInt(value.toString().replace('px', ''))]),
) as Record<keyof typeof screens, number>

interface WindowSizeResult {
  windowWidth: number
  getDeviceViewType: () => ScreenType
}

// TODO: Remove this, if possible. This sort of thing should be done in CSS, so the SSR HTML works on all devices without jank
export function useWindowSize(): WindowSizeResult {
  const [windowWidth, setWindowWidth] = useState(0)

  useEffect(() => {
    setWindowWidth(window.innerWidth)
  }, [])

  useEffect(() => {
    function debounce<Params extends unknown[]>(
      func: (...args: Params) => unknown,
      timeout: number,
    ): (...args: Params) => void {
      let timer: NodeJS.Timeout
      return (...args: Params) => {
        clearTimeout(timer)
        timer = setTimeout(() => {
          func(...args)
        }, timeout)
      }
    }

    const debounceResize = debounce(() => setWindowWidth(window.innerWidth), 300)
    window.addEventListener('resize', debounceResize)

    return () => window.removeEventListener('resize', debounceResize)
  }, [])

  const getDeviceViewType = useCallback((): ScreenType => {
    const { sm, lg, xl } = screenPixels
    return {
      isTabletView: windowWidth >= sm && windowWidth < lg,
      isMobileView: windowWidth < sm,
      isDesktopView: windowWidth >= lg && windowWidth <= xl,
      isXlView: windowWidth >= xl,
    }
  }, [windowWidth])

  return { windowWidth, getDeviceViewType }
}
