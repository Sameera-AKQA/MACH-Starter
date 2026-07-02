'use strict'

const { createFlatConfig } = require('@repo/eslint-config/flat-compat.js')

module.exports = createFlatConfig(__dirname, require('./.eslintrc.js'), [
  'next.config.js.bak',
  'src/lib/__generated__/**',
  'out/**',
  'public/**',
  'test-results/**',
  '**/*.md',
])
