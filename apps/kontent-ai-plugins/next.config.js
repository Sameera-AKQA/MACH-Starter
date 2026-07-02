module.exports = () => {
  /** @type {import('next').NextConfig} */
  const nextConfig = {
    reactStrictMode: true,
    trailingSlash: false,
    typescript: {
      ignoreBuildErrors: process.env.IGNORE_TYPESCRIPT_ERRORS === 'true',
    },
    transpilePackages: ['@repo/core', '@repo/ui', '@repo/features'],
  }
  return nextConfig
}
