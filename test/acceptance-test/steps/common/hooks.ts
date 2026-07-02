import { createBdd } from 'playwright-bdd'

import { loadAutomationEnvProfile } from '../../utils/load-env-profile'

const { BeforeAll } = createBdd()

BeforeAll(() => {
  const environment = loadAutomationEnvProfile()

  console.log(`Environment: ${environment}`)
})
