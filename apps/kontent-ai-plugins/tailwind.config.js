const defaults = require('tailwindcss/defaultTheme')
const screens = require('@repo/ui/screens.json')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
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
    extend: {
      gridTemplateRows: {
        layout: 'auto 1fr auto',
      },
      height: {
        map: '300px',
        'map-lg': '420px',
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
  plugins: [require('@tailwindcss/aspect-ratio')],
}
