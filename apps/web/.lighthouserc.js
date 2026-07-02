const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || 'http://localhost'
const localOnly = origin === 'http://localhost'

const paths = process.env.LHCI_PATHS?.split(',').map((p) => p.trim()) ?? []
if (!paths.length) {
  // Default paths
  paths.push('/')
}
const urls = paths.map((path) => new URL(path, origin).href)
const cpuMultiplier = process.env.LHCI_CPU_MULTIPLIER ? process.env.LHCI_CPU_MULTIPLIER : 2.0
// const extraHeaders = origin.endsWith('pages.dev')
//   ? JSON.stringify({
//       'CF-Access-Client-Id': process.env.CLOUDFLARE_ACCESS_CLIENT_ID,
//       'CF-Access-Client-Secret': process.env.CLOUDFLARE_ACCESS_CLIENT_SECRET,
//     })
//   : undefined

const isCI = process.env.CI === 'true' || process.env.CI === '1'
const chromeFlags = isCI ? '--headless --no-sandbox' : undefined
const throttling = isCI
  ? {
      // The default throttling of 4 doesn't work well in the CI environment
      // (which is underpowered, resulting in poorer than realistic results),
      // so we have to use a lower value.
      // (See https://github.com/GoogleChrome/lighthouse/blob/master/docs/throttling.md#calibrating-the-cpu-slowdown)
      cpuSlowdownMultiplier: cpuMultiplier,
    }
  : undefined

const serverBaseUrl = process.env.LHCI_SERVER
const token = process.env.LHCI_BUILD_TOKEN
let basicAuth = {
  username: process.env.LHCI_USERNAME || 'akqa',
  password: process.env.LHCI_PASSWORD,
}
if (!basicAuth.password) {
  basicAuth = undefined
}

const target = !!serverBaseUrl && !!token ? 'lhci' : 'temporary-public-storage'

const assert =
  process.env.LHCI_FAIL_ON_ASSERTIONS !== 'false'
    ? {
        preset: 'lighthouse:recommended',
        assertions: {
          'categories:performance': ['warn', { minScore: 0.9 }],
          'categories:accessibility': ['error', { minScore: 1 }],
          'categories:best-practices': ['warn', { minScore: 1 }],
          'categories:seo': ['warn', { minScore: 1 }],
          'categories:pwa': 'off',
        },
      }
    : {
        assertions: {
          'categories:performance': ['warn', { minScore: 1 }],
          'categories:accessibility': ['warn', { minScore: 1 }],
          'categories:best-practices': ['warn', { minScore: 1 }],
          'categories:seo': ['warn', { minScore: 1 }],
          'categories:pwa': 'off',
        },
      }

const config = {
  ci: {
    healthcheck: {},
    collect: {
      startServerCommand: localOnly ? 'yarn start' : undefined,
      url: urls,
      settings: {
        chromeFlags,
        throttling,
        // extraHeaders,
      },
    },
    assert,
    upload: {
      target,
      serverBaseUrl,
      basicAuth,
      token,
      ignoreDuplicateBuildFailure: true,
    },
  },
}

module.exports = config
