'use client'

import clsx from 'clsx'
import { useKeenSlider } from 'keen-slider/react'
import { ReactNode, useState } from 'react'

import Button from '@repo/ui/components/atoms/button/Button'
import ChevronHorizontal from '@repo/ui/components/atoms/icons/chevron-horizontal/ChevronHorizontal'
import { minWidth } from '@repo/ui/utils/screens'

export type CarouselProps = {
  /** make sure each children slide has className "keen-slider__slide"
   * please see its stories for example.
   */
  children: ReactNode
  mobileDisplayCount?: number
  tabletDisplayCount?: number
  desktopDisplayCount?: number
  isDragEnabled?: boolean
  className?: string
}

const Carousel = ({
  children,
  mobileDisplayCount = 1.2,
  tabletDisplayCount = 1,
  desktopDisplayCount = 1,
  className = '',
  isDragEnabled = true,
}: CarouselProps): JSX.Element => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    slides: {
      perView: mobileDisplayCount,
      spacing: 16,
    },
    drag: isDragEnabled,
    slideChanged(currentSlider) {
      setCurrentSlide(currentSlider.track.details.rel)
    },
    created() {
      setLoaded(true)
    },
    breakpoints: {
      [minWidth.md]: {
        slides: {
          perView: tabletDisplayCount,
          spacing: 32,
        },
      },
      [minWidth.lg]: {
        slides: {
          perView: desktopDisplayCount,
          spacing: 32,
        },
      },
    },
  })

  return (
    <div className={className}>
      {/* need to set max width to slider or its width will extend wildly
        and max-width:100% doesn't work in this case
        max-width is set using carousel-max-w class
        please see globals.css for its declaration
      */}
      <div ref={sliderRef} className="carousel-max-w mb-8 flex overflow-hidden md:mb-5">
        {children}
      </div>
      {loaded &&
        instanceRef.current &&
        instanceRef.current.track.details &&
        instanceRef.current.track.details.slides.length > 1 && (
          <div className="flex items-center justify-between">
            <Button
              className="hidden pr-8 md:block"
              onClick={(e) => {
                e.stopPropagation()
                instanceRef.current?.prev()
              }}
              ariaLabel="Previous slide"
            >
              <ChevronHorizontal className="h-6 w-3.5" />
            </Button>
            <div className="flex md:justify-center">
              {[...Array(instanceRef.current.track.details.maxIdx + 1).keys()].map((idx) => {
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      instanceRef.current?.moveToIdx(idx)
                    }}
                    className={clsx(
                      'mx-2 h-3 w-3 rounded-full',
                      idx !== currentSlide && 'bg-grey-300',
                      idx === currentSlide && 'bg-grey-900',
                    )}
                    aria-label={`Page ${idx}`}
                  />
                )
              })}
            </div>
            <Button
              className="hidden pl-8 md:block"
              onClick={(e) => {
                e.stopPropagation()
                instanceRef.current?.next()
              }}
              ariaLabel="Next slide"
            >
              <ChevronHorizontal direction="right" className="h-6 w-3.5" />
            </Button>
          </div>
        )}
    </div>
  )
}

export default Carousel
