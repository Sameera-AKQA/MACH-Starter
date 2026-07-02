import { ContentEnvironment, EnvironmentConfig } from './types/environments'
import { SearchConfig } from './types/search'

export const ALGOLIA_CONFIG: SearchConfig = {
  appId: process.env.NEXT_PUBLIC_ALGOLIA_APP_ID || '',
  apiKey: process.env.NEXT_PUBLIC_ALGOLIA_API_KEY || '',
}

export const ENVIRONMENT_CONFIG: Record<ContentEnvironment, EnvironmentConfig> = {
  development: {
    branch: 'develop',
    pipeline: 'content-publish-develop',
    deploymentEnvironmentSlug: 'test',
  },
  staging: {
    branch: 'staging',
    pipeline: 'content-publish-staging',
    deploymentEnvironmentSlug: 'staging',
  },
  production: {
    branch: 'main',
    pipeline: 'content-publish-main',
    deploymentEnvironmentSlug: 'production',
  },
}

export function isEnvironment(environment: string | string[] | undefined): environment is ContentEnvironment {
  if (environment == undefined) return false
  return !Array.isArray(environment) && environment in ENVIRONMENT_CONFIG
}

export const LAST_PUBLISH_DATE = 'LAST_PUBLISH_DATE'
