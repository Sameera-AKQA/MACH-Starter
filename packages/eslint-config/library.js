const { baseRules } = require('./elements/eslint-rules')
const { typescriptOverrides } = require('./elements/eslint-overrides')

/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: ['eslint:recommended', 'prettier', 'eslint-config-turbo'],
  plugins: ['import', 'only-warn'],
  globals: {
    React: true,
    JSX: true,
  },
  env: {
    node: true,
  },
  ignorePatterns: [
    // Ignore dotfiles
    '.*.js',
    'node_modules/',
    'dist/',
  ],
  rules: {
    ...baseRules,
  },
  overrides: [typescriptOverrides],
}
