const { baseRules } = require('./elements/eslint-rules')
const { typescriptOverrides } = require('./elements/eslint-overrides')

/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: ['eslint:recommended', 'prettier', 'eslint-config-turbo'],
  plugins: ['only-warn'],
  globals: {
    React: true,
    JSX: true,
  },
  env: {
    node: true,
    browser: true,
  },
  ignorePatterns: [
    // Ignore dotfiles
    '.*.js',
    'node_modules/',
  ],
  rules: {
    ...baseRules,
  },
  overrides: [typescriptOverrides],
}
