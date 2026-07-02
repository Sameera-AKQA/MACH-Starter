const analyze = process.env.ANALYZE
const { CMS_PROVIDER } = require('@repo/core/config/environment')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: Boolean(analyze),
  ...(analyze ? { analyzerMode: analyze } : {}),
})
const createNextIntlPlugin = require('next-intl/plugin')

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts')

const frameAncestors = {
  contentful: 'https://app.contentful.com',
  contentstack: 'https://app.contentstack.com',
  'kontent.ai': 'https://app.kontent.ai',
}

module.exports = () => {
  /** @type {import('next').NextConfig} */
  const nextConfig = {
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            {
              key: 'Content-Security-Policy',
              value: `frame-ancestors ${frameAncestors[CMS_PROVIDER]}`,
            },
          ],
        },
      ]
    },
    reactStrictMode: true,
    /** E2E: allow Playwright to drive `next dev` at http://127.0.0.1:3000 (Next 16 dev origin check). */
    allowedDevOrigins: ['127.0.0.1', '::ffff:127.0.0.1'],
    trailingSlash: false,
    typescript: {
      ignoreBuildErrors: process.env.IGNORE_TYPESCRIPT_ERRORS === 'true',
    },
    images: {
      deviceSizes: [375, 640, 768, 828, 1024, 1280, 1536],
      loader: 'custom',
    },
    transpilePackages: ['@repo/core', '@repo/ui', '@repo/features'],
  }
  return withNextIntl(withBundleAnalyzer(nextConfig))
}
