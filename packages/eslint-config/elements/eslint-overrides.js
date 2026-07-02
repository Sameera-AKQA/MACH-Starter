const { typescriptRules } = require('./eslint-rules')

/** @type {import("eslint").Linter.ConfigOverride} */
const typescriptOverrides = {
  // Typescript overrides
  files: ['*.ts', '*.tsx'],
  extends: ['plugin:@typescript-eslint/recommended', 'plugin:@typescript-eslint/recommended-requiring-type-checking'],
  plugins: ['@typescript-eslint'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    project: './tsconfig.json',
  },
  settings: {
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
    },
  },
  rules: {
    ...typescriptRules,
  },
}

module.exports = {
  typescriptOverrides,
}
