import { ManagementClient } from '@kontent-ai/management-sdk'

import { ENVIRONMENT_ID, API_KEY } from '../constants/environments'

export const apiClient = new ManagementClient({
  environmentId: ENVIRONMENT_ID,
  apiKey: API_KEY,
})
