/** @type {import('jest').Config} */
module.exports = {
  preset: '@repo/jest-presets/next',
  moduleNameMapper: {
    '^next-intl$': '<rootDir>/src/__mocks__/next-intl.tsx',
    '^next-intl/server$': '<rootDir>/src/__mocks__/next-intl-server.tsx',
  },
}
