const baseConfig = require('../../.prettierrc.js')

/** @type {import("prettier").Config} */
module.exports = {
  ...baseConfig,

  plugins: [...baseConfig.plugins, 'prettier-plugin-tailwindcss'],
  tailwindConfig: './tailwind.config.js',
}
