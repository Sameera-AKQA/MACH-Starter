import type { StorybookConfig } from '@storybook/nextjs'
import { createRequire } from 'module'
import { dirname, join, resolve } from 'path'
import { fileURLToPath } from 'url'

const require = createRequire(import.meta.url)
const storybookDir = dirname(fileURLToPath(import.meta.url))

export default {
  stories: ['../../../packages/ui/src/**/*.stories.mdx', '../../../packages/ui/src/**/*.stories.@(js|jsx|ts|tsx)'],

  addons: [
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@chromatic-com/storybook'),
  ],

  framework: getAbsolutePath('@storybook/nextjs') as StorybookConfig['framework'],

  staticDirs: ['../public'],

  typescript: {
    reactDocgen: 'react-docgen-typescript',
    check: false,
  },

  webpackFinal: async (config) => {
    config.resolve = config.resolve ?? {}
    config.resolve.alias = {
      ...config.resolve.alias,
      'next-intl/server': resolve(storybookDir, '../../../packages/ui/src/__mocks__/next-intl-server.tsx'),
      'next-intl$': resolve(storybookDir, '../../../packages/ui/src/__mocks__/next-intl.tsx'),
    }

    return config
  },
} satisfies StorybookConfig

function getAbsolutePath(packageName: string) {
  return dirname(require.resolve(join(packageName, 'package.json')))
}
