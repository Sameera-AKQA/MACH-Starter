/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ['@repo/eslint-config/next.js'],
  settings: {
    next: {
      rootDir: ['../../apps/web'],
    },
  },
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
                from: '../../apps',
                message: '\nFeature code must not reference apps.',
              },
              {
                target: './src',
                from: '../ui',
                message: '\nFeature code must not reference UI components.',
              },
              {
                target: './src/types',
                from: './src',
                message: '\nTypes code must not reference external features.',
              },
              {
                target: './src/content',
                from: './src/!(content|utils)/**/*',
                message: '\nContent code must not reference external features.',
              },
              {
                target: './src/images',
                from: './src/!(images|utils)/**/*',
                message: '\nImages code must not reference external features.',
              },
            ],
          },
        ],
      },
    },
  ],
}
