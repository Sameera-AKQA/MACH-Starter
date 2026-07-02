/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ['@repo/eslint-config/library.js'],
  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      rules: {
        'import/no-restricted-paths': [
          'warn',
          {
            zones: [
              {
                target: './src',
                from: '../features',
                message: '\nCore code must not reference features.',
              },
              {
                target: './src',
                from: '../ui',
                message: '\nCore code must not reference UI.',
              },
              {
                target: './src',
                from: '../../apps',
                message: '\nCore code must not reference apps.',
              },
            ],
          },
        ],
      },
    },
  ],
}
