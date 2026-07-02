/** @type {import("eslint").Linter.RulesRecord} */
const baseRules = {
  camelcase: 'error',
}

/** @type {import("eslint").Linter.RulesRecord} */
const reactRules = {
  'jsx-a11y/alt-text': [
    'warn',
    {
      elements: ['img', 'object', 'area', 'input[type="image"]'],
      img: ['NextImage'],
      object: ['Object'],
      area: ['Area'],
      'input[type="image"]': ['InputImage'],
    },
  ],
  'react/self-closing-comp': [
    'warn',
    {
      component: true,
      html: true,
    },
  ],
}

const allowedAcronyms = []

/** @type {import("eslint").Linter.RulesRecord} */
const typescriptRules = {
  // Rules disabled because they're unnecessary for TypeScript
  // See https://typescript-eslint.io/linting/troubleshooting/performance-troubleshooting/#eslint-plugin-import
  'import/default': 'off',
  'import/named': 'off',
  'import/namespace': 'off',
  'import/no-named-as-default-member': 'off',

  // TypeScript specific rules

  '@typescript-eslint/explicit-module-boundary-types': 'error',

  '@typescript-eslint/naming-convention': [
    'error',
    {
      selector: 'interface',
      format: ['PascalCase'],
      custom: {
        regex: allowedAcronyms ? `^(?!${allowedAcronyms.join('|')})I[A-Z]` : '^I[A-Z]',
        match: false,
      },
    },
  ],

  'no-unused-vars': 'off',
  '@typescript-eslint/no-unused-vars': [
    'error',
    {
      args: 'after-used',
      argsIgnorePattern: '^_',
      ignoreRestSiblings: true,
      varsIgnorePattern: '^_',
    },
  ],
  '@typescript-eslint/no-unnecessary-type-assertion': 'off',
  '@typescript-eslint/no-unused-expressions': 'off',
  '@typescript-eslint/no-duplicate-type-constituents': 'off',
  '@typescript-eslint/no-unsafe-argument': 'off',
  '@typescript-eslint/no-unsafe-assignment': 'off',
  '@typescript-eslint/no-unsafe-call': 'off',
  '@typescript-eslint/no-unsafe-enum-comparison': 'off',
  '@typescript-eslint/prefer-promise-reject-errors': 'off',
  '@typescript-eslint/unbound-method': 'off',
}

module.exports = {
  baseRules,
  reactRules,
  typescriptRules,
}
