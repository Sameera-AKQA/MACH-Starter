/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ['@repo/eslint-config/next.js', 'plugin:storybook/recommended'],
  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      rules: {},
    },
  ],
}
