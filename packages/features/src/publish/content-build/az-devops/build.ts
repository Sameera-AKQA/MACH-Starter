/* eslint-disable */
const PIPELINE_WORKSPACE = process.env.BUILD_PIPELINE_WORKSPACE || ''
const PIPELINE_ID = process.env.BUILD_PIPELINE_ID || ''
// const PIPELINE_AUTH = process.env.BUILD_PIPELINE_AUTH

export const PIPELINES_API_URL = `https://dev.azure.com/${PIPELINE_WORKSPACE}/_apis/pipelines/${PIPELINE_ID}/runs?api-version=7.0`

export default function triggerPipeline(pipeline: string, branch: string) {
  // Triggers as full rebuild
  //TODO: TO BE IMPLEMENTED
  const status = 200
  return status
}
