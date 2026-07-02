// This import statement fails when running from az-pipelines
// uncomment next line and remove lines 4 and 5 if Bitbucket is going to be used
// import { REPO_SLUG, WORKSPACE } from 'bitbucket.json'
const REPO_SLUG = ''
const WORKSPACE = ''

export const PIPELINES_API_URL = `https://api.bitbucket.org/2.0/repositories/${WORKSPACE}/${REPO_SLUG}/pipelines`
export const ENVIRONMENTS_API_URL = `https://api.bitbucket.org/2.0/repositories/${WORKSPACE}/${REPO_SLUG}/environments`
export const DEPLOYMENT_CONFIG_API_URL = `https://api.bitbucket.org/2.0/repositories/${WORKSPACE}/${REPO_SLUG}/deployments_config/environments`
