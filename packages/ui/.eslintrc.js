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
                from: '../features',
                message: '\nUI code must not reference features.',
              },
              {
                target: './src',
                from: '../../apps',
                message: '\nUI code must not reference apps.',
              },
              {
                target: './src',
                from: './src/**/*.@(stories|example|examples).{ts,tsx}',
                message: '\nStory and example code should not be referenced outside of stories or tests.',
              },
              {
                target: './src/components/atoms',
                from: './src/components/!(atoms)/**/*',
                message: '\nAtomic Design "atoms" must not reference "molecules", "organisms", or external components.',
              },
              {
                target: './src/components/molecules',
                from: './src/components/!(atoms|molecules)/**/*',
                message: '\nAtomic Design "molecules " must not reference "organisms", or external components.',
              },
              {
                target: './src/components/organisms',
                from: './src/components/!(atoms|molecules|organisms)/**/*',
                message: '\nAtomic Design "organisms" must not reference external components.',
              },
            ],
          },
        ],
      },
    },
    {
      // Storybook overrides
      files: ['*.stories.tsx'],
      rules: {
        '@typescript-eslint/explicit-module-boundary-types': 'off',
        'import/no-restricted-paths': 'off',
      },
    },
  ],
}
