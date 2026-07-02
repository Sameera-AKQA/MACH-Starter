'use client'

import { cx, VariantProps } from 'class-variance-authority'
import { Fragment, ReactNode, RefObject, useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

import { animationVariants } from './AnimationWrapper.styles'

/** Observes a container ref for viewport intersection, triggering once. Returns false when no ref is provided. */
const useContainerInView = (containerRef?: RefObject<HTMLElement | null>): boolean => {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = containerRef?.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef?.current])

  return inView
}

export interface AnimationWrapperProps extends VariantProps<typeof animationVariants> {
  children: ReactNode
  className?: string
  as?: 'div' | 'td'
  offset?: number
  /** Shared container ref — for moveWithCursor it defines the hover area; for other animations it is observed for viewport intersection instead of the element itself. */
  containerRef?: RefObject<HTMLElement | null>
  /** Transition duration in ms for moveWithCursor (default 2000). */
  duration?: number
  /**
   * When set, drives the animation in-view state from the parent instead of observing this node
   * (e.g. tbody observes once; cells skip per-cell IntersectionObserver).
   */
  externalInView?: boolean
}

interface LineByLineAnimationProps extends Exclude<AnimationWrapperProps, 'offset'> {
  animation: 'slideUpLineByLine'
  children: string
}

interface MoveWithCursorAnimationProps extends AnimationWrapperProps {
  animation: 'moveWithCursor' | 'moveWithCursorOpposite'
  children: ReactNode
  offset?: number
}

/**
 * AnimationWrapper is a component that wraps a child element and animates it when it enters the viewport.
 * Line by line animation can only be used with a string.
 * @param animation - animation name.
 * @param delay - The delay to use (in milliseconds). If there is a different delay for different screen sizes, use the animation-delay-* classes in className.
 * @param children - The child elements.
 * @param className - The class name to use.
 * @param as - The HTML element to render (default: 'div').
 */
const AnimationWrapper = (props: AnimationWrapperProps): JSX.Element => {
  const { animation, delay, children, className, as: Component = 'div', containerRef, externalInView } = props
  const useExternalInView = externalInView !== undefined
  const useSelfObserver = !containerRef && !useExternalInView
  const { ref, inView: selfInView } = useInView({ triggerOnce: true, skip: !useSelfObserver })
  const containerInView = useContainerInView(useSelfObserver || useExternalInView ? undefined : containerRef)
  const internalResolvedInView = useSelfObserver ? selfInView : containerInView
  const resolvedInView = useExternalInView ? externalInView : internalResolvedInView

  if (animation === 'slideUpLineByLine' && typeof children === 'string') {
    return (
      <LineByLineAnimation {...props} animation="slideUpLineByLine">
        {children}
      </LineByLineAnimation>
    )
  }

  if (animation === 'moveWithCursor' || animation === 'moveWithCursorOpposite') {
    return (
      <MoveWithCursorAnimation {...props} animation={animation}>
        {children}
      </MoveWithCursorAnimation>
    )
  }

  return (
    <Component
      ref={useSelfObserver ? ref : undefined}
      className={cx(animationVariants({ animation, delay, inView: resolvedInView }), className)}
    >
      {children}
    </Component>
  )
}

const DEFAULT_CURSOR_OFFSET = 20

const MoveWithCursorAnimation = ({
  animation,
  children,
  className,
  offset = DEFAULT_CURSOR_OFFSET,
  as: Component = 'div',
  containerRef: externalContainerRef,
  duration = 2000,
}: MoveWithCursorAnimationProps): JSX.Element => {
  const elementRef = useRef<HTMLElement | null>(null)
  const translateRef = useRef({ x: 0, y: 0 })
  const rafIdRef = useRef(0)
  const internalContainerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = elementRef.current
    const container = externalContainerRef?.current ?? internalContainerRef.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2 - translateRef.current.x
        const centerY = rect.top + rect.height / 2 - translateRef.current.y
        const dx = e.clientX - centerX
        const dy = e.clientY - centerY
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance < 1) return

        const multiplier = animation === 'moveWithCursorOpposite' ? -1 : 1
        const damping = 0.5
        const x = Math.max(-offset, Math.min(offset, dx * damping)) * multiplier
        const y = Math.max(-offset, Math.min(offset, dy * damping)) * multiplier

        translateRef.current = { x, y }
        element.style.transform = `translate(${x}px, ${y}px)`
      })
    }

    const handleMouseLeave = () => {
      cancelAnimationFrame(rafIdRef.current)
      translateRef.current = { x: 0, y: 0 }
      element.style.transform = 'translate(0, 0)'
    }

    container?.addEventListener('mousemove', handleMouseMove)
    container?.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(rafIdRef.current)
      container?.removeEventListener('mousemove', handleMouseMove)
      container?.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [offset, externalContainerRef, animation])

  return (
    <Component
      ref={(el: HTMLElement | null) => {
        internalContainerRef.current = el
      }}
      className="w-full h-full"
    >
      <div
        ref={(el: HTMLElement | null) => {
          elementRef.current = el
        }}
        className={cx('will-change-transform transition-transform ease-out', className)}
        style={{ transitionDuration: `${duration}ms` }}
      >
        {children}
      </div>
    </Component>
  )
}

const LineByLineAnimation = ({
  animation,
  delay,
  children,
  className,
  as: Component = 'div',
  containerRef: externalContainerRef,
}: LineByLineAnimationProps) => {
  const words = children.trim().split(' ')
  const useSelfObserver = !externalContainerRef
  const { ref: observerRef, inView: selfInView } = useInView({ triggerOnce: true, skip: !useSelfObserver })
  const containerInView = useContainerInView(useSelfObserver ? undefined : externalContainerRef)
  const resolvedInView = useSelfObserver ? selfInView : containerInView
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])

  const addToRefs = (element: HTMLSpanElement | null, index: number) => {
    wordRefs.current[index] = element
  }

  const wordsElementsInArray = words.map((text, i) => {
    return (
      <span
        className={cx(
          'js-ready:opacity-0 inline-block',
          animationVariants({ animation, delay, inView: resolvedInView }),
          className,
        )}
        ref={(el) => addToRefs(el, i)}
        key={`word-${i}`}
      >
        {text}
      </span>
    )
  })

  useEffect(() => {
    wordRefs.current.forEach((element) => {
      if (element) {
        element.setAttribute(
          'style',
          `animation-delay:${(element.offsetTop / element.clientHeight) * 0.1 + 0.001 * (delay ?? 0)}s`,
        )
      }
    })
  }, [delay, words])

  return (
    <div ref={useSelfObserver ? observerRef : undefined}>
      <Component>
        {wordsElementsInArray.map((element, index) => {
          return <Fragment key={`word-${index}`}>{element} </Fragment>
        })}
      </Component>
    </div>
  )
}

export default AnimationWrapper
