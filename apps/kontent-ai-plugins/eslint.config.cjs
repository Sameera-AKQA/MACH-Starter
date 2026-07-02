'use strict'

const { createFlatConfig } = require('@repo/eslint-config/flat-compat.js')

module.exports = createFlatConfig(__dirname, require('./.eslintrc.js'), ['out/**', 'public/**', '**/*.md'])
