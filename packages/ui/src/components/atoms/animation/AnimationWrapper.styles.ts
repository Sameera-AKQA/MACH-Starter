import { cva } from 'class-variance-authority'

export const animationVariants = cva('', {
  variants: {
    animation: {
      fadeIn: 'js-ready:opacity-0',
      slideUp: 'js-ready:opacity-0',
      slideUpLineByLine: 'js-ready:opacity-0',
      glow: 'flex items-center justify-center border border-solid border-transparent animate-glow',
      scaleUp: 'js-ready:opacity-0',
      moveWithCursor: '',
      moveWithCursorOpposite: '',
      skeletonPulse: 'animate-skeleton-pulse',
    },
    delay: {
      100: 'animation-delay-100',
      200: 'animation-delay-200',
      300: 'animation-delay-300',
      400: 'animation-delay-400',
      500: 'animation-delay-500',
      600: 'animation-delay-600',
      700: 'animation-delay-700',
      800: 'animation-delay-800',
    },
    inView: {
      true: '',
      false: '',
    },
  },
  defaultVariants: {
    inView: false,
  },
  compoundVariants: [
    {
      animation: 'fadeIn',
      inView: true,
      class: 'animate-fade-in',
    },
    {
      animation: 'slideUp',
      inView: true,
      class: 'animate-slide-up',
    },
    {
      animation: 'slideUpLineByLine',
      inView: true,
      class: 'animate-slide-up-line-by-line',
    },
    {
      animation: 'scaleUp',
      inView: true,
      class: 'animate-scale-up',
    },
  ],
})
