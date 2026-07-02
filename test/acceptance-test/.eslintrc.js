/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ['@repo/eslint-config/library.js'],
  ignorePatterns: ['.features-gen/**', 'playwright-report/**', 'test-results/**'],
  overrides: [
    {
      files: ['steps/**/*.ts'],
      rules: {
        '@typescript-eslint/explicit-module-boundary-types': 'off',
        'no-empty-pattern': 'off',
      },
    },
  ],
}
