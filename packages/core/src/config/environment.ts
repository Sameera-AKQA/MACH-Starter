export const ALGOLIA_APP_ID = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID || ''
export const ALGOLIA_API_KEY = process.env.NEXT_PUBLIC_ALGOLIA_API_KEY || ''
export const CMS_ACCESS_TOKEN = process.env.CMS_ACCESS_TOKEN || ''
export const ENABLE_PREVIEW = process.env.ENABLE_PREVIEW === 'true'
export const CMS_PREVIEW_ACCESS_TOKEN = process.env.CMS_PREVIEW_ACCESS_TOKEN || ''
export const CMS_BRANCH = process.env.NEXT_PUBLIC_CMS_BRANCH
export const CMS_ENVIRONMENT = process.env.NEXT_PUBLIC_CMS_ENVIRONMENT || 'production'
export const CMS_PROVIDER = process.env.CMS_PROVIDER || ''
export const CMS_SPACE_KEY = process.env.CMS_SPACE_KEY || ''
export const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
export const INDEX_PREFIX = process.env.NEXT_PUBLIC_INDEX_PREFIX || 'website'
export const IS_PRODUCTION = process.env.NODE_ENV === 'production'
export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'http://localhost:3000'
export const VERCEL_WEBHOOK_SECRET = process.env.VERCEL_WEBHOOK_SECRET
export const NEW_RELIC_LICENSE_KEY = process.env.NEW_RELIC_LICENSE_KEY
export const BUILD_FAILURE_WEBHOOK_ENABLED = process.env.BUILD_FAILURE_WEBHOOK_ENABLED
export const BUILD_FAILURE_DEPLOYMENT_ENVS = process.env.BUILD_FAILURE_DEPLOYMENT_ENVS
