export type ContentEnvironment = 'production' | 'staging' | 'development'
export type DeploymentEnvironmentSlug = 'test' | 'staging' | 'production'

export type EnvironmentConfig = {
  branch: string
  pipeline: string
  deploymentEnvironmentSlug: DeploymentEnvironmentSlug
}
