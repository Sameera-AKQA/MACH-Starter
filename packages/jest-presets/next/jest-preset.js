/** @type {import('jest').Config} */
module.exports = {
  roots: ['<rootDir>'],
  setupFiles: ['@repo/jest-presets/next/jest.shim.js'],
  setupFilesAfterEnv: ['@repo/jest-presets/next/jest.setup.js'],
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { diagnostics: false }],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  modulePathIgnorePatterns: ['<rootDir>/test/__fixtures__', '<rootDir>/node_modules', '<rootDir>/dist'],
  preset: 'ts-jest',
}
