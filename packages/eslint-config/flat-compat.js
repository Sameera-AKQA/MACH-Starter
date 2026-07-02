'use strict'

const { FlatCompat } = require('@eslint/eslintrc')
const eslintJs = require('@eslint/js')
const nextCoreWebVitals = require('eslint-config-next/core-web-vitals')
const { reactRules } = require('./elements/eslint-rules')

const reactHooksUpgradeRules = {
  // React Hooks v7, pulled in by eslint-config-next@16, enables React Compiler
  // diagnostics that require source refactors. Keep the Next 16 config upgrade
  // focused by preserving the pre-upgrade lint surface for now.
  'react-hooks/immutability': 'off',
  'react-hooks/incompatible-library': 'off',
  'react-hooks/refs': 'off',
  'react-hooks/set-state-in-effect': 'off',
}

function usesNextConfig(legacyConfig) {
  const extendedConfigs = Array.isArray(legacyConfig.extends) ? legacyConfig.extends : [legacyConfig.extends]

  return extendedConfigs.some(
    (config) => config === '@repo/eslint-config/next.js' || config === '@repo/eslint-config/react-internal.js',
  )
}

function withRepoReactRules(configs) {
  return configs
    .filter((config) => config.name !== 'next/typescript')
    .map((config, index) =>
      index === 0
        ? {
            ...config,
            rules: {
              ...config.rules,
              ...reactRules,
              ...reactHooksUpgradeRules,
            },
          }
        : config,
    )
}

/**
 * Bridge legacy `.eslintrc`-style config to ESLint 9 flat config.
 *
 * @param {string} baseDirectory Absolute path to the package (where `eslint.config.cjs` lives).
 * @param {import('eslint').Linter.Config} legacyConfig Exported legacy config object.
 * @param {string[]} [extraIgnores] Additional `ignores` globs (relative to `baseDirectory`).
 * @returns {import('eslint').Linter.Config[]}
 */
function createFlatConfig(baseDirectory, legacyConfig, extraIgnores = []) {
  const compat = new FlatCompat({
    baseDirectory,
    resolvePluginsRelativeTo: baseDirectory,
    recommendedConfig: eslintJs.configs.recommended,
    allConfig: eslintJs.configs.all,
  })

  return [
    {
      ignores: [
        '**/node_modules/**',
        '**/dist/**',
        '**/.next/**',
        '**/coverage/**',
        '**/storybook-static/**',
        ...extraIgnores,
      ],
    },
    ...(usesNextConfig(legacyConfig) ? withRepoReactRules(nextCoreWebVitals) : []),
    ...compat.config(legacyConfig),
  ]
}

module.exports = { createFlatConfig }
