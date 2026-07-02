const defaults = require('tailwindcss/defaultTheme')
const screens = require('@repo/ui/screens.json')
const plugin = require('tailwindcss/plugin')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  safelist: [
    {
      pattern: /text-(left|center|right|justify)/,
    },
    {
      pattern: /aspect-w-(16|3|1)/,
    },
    {
      pattern: /aspect-h-(9|2|1)/,
    },
  ],
  theme: {
    screens: { ...screens },
    colors: ({ colors }) => ({
      inherit: colors.inherit,
      current: colors.current,
      transparent: colors.transparent,
      black: colors.black,
      white: colors.white,
      orange: '#FF7F30',
      lightblue: '#E7F1FA',
      blue: '#6FCFEB',
      primary: {
        900: '#1B3567',
        800: '#234483',
        700: '#2E5AAD',
        600: '#3567C7',
        500: '#547FD1',
        400: '#87A5DF',
        300: '#AEC2E9',
        200: '#C8D6F0',
        100: '#E2E9F7 ',
        50: '#EEF2FA',
      },
      grey: {
        900: '#111928',
        800: '#1F2A37',
        700: '#374151',
        600: '#4B5563',
        500: '#6B7280',
        400: '#9CA3AF',
        300: '#D1D5DB',
        200: '#E5E7EB',
        100: '#F3F4F6',
        50: '#F9FAFB',
      },
      red: {
        700: '#C81E1E',
        500: '#F05252',
        100: '#FDE8E8',
      },
      green: {
        900: '#0E4E42',
        700: '#046C4E',
        400: '#B3DE68',
        100: '#DEF7EC',
      },
      yellow: {
        900: '#714B17',
        100: '#FCEED8',
      },
      brightblue: '#1C64F2',
    }),
    fontFamily: {
      sans: ['"Source Sans 3"', ...defaults.fontFamily.sans],
      mono: defaults.fontFamily.mono,
    },
    fontWeight: { light: 300, normal: 400, medium: 500, semibold: 600, bold: 700 },
    animationDelay: {
      100: '100',
      200: '200',
      300: '300',
      400: '400',
      500: '500',
      600: '600',
      700: '700',
      800: '800',
    },
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slideUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'skeleton-pulse': 'skeleton-pulse 1.2s ease-in-out infinite',
        glow: 'glow 5s ease-in-out infinite',
        'slide-up-line-by-line': 'slideUp 0.3s cubic-bezier(0.3, 0.8, 0.3, 1) forwards',
        'scale-up': 'scaleUp 0.5s ease-in-out forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleUp: {
          from: { opacity: '0', transform: 'scale(0)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'skeleton-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        glow: {
          '0%': { '--gradient-angle': '0deg' },
          '100%': { '--gradient-angle': '360deg' },
        },
      },
      gridTemplateRows: {
        layout: 'auto 1fr auto',
      },
      height: {
        map: '420px',
        'map-lg': '650px',
      },
      listStyleType: {
        circle: 'circle',
        'lower-alpha': 'lower-alpha',
      },
      borderRadius: {
        '4xl': '2.5rem',
      },
    },
  },
  corePlugins: {
    aspectRatio: false,
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
    plugin(({ addVariant, matchUtilities, theme }) => {
      addVariant('js-ready', '@media (scripting: enabled)')

      matchUtilities(
        {
          'animation-delay': (value) => ({
            animationDelay: `${value}ms`,
          }),
        },
        { values: theme('animationDelay') },
      )

      matchUtilities(
        {
          'bg-gradient-glow': (value) => ({
            background: `linear-gradient(${value}, ${value}) padding-box, conic-gradient(from var(--gradient-angle, 0deg), transparent, white 10%, transparent 20%) border-box`,
          }),
        },
        { values: theme('colors'), type: 'color' },
      )
    }),
  ],
}
