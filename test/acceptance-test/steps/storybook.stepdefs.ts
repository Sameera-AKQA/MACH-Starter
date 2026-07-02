import { expect, takeSnapshot } from '@chromatic-com/playwright'

import { Then, When } from '../fixtures'
import { envOr } from '../utils/env'

function chromaticEnabled(): boolean {
  return Boolean(process.env.CHROMATIC_PROJECT_TOKEN?.trim())
}

When('I visit the storybook component {string}', async ({ storybookPage, $testInfo }, componentUrl: string) => {
  if (!chromaticEnabled()) {
    $testInfo.skip(true, 'CHROMATIC_PROJECT_TOKEN unset — skipping Storybook visual scenario')

    return
  }

  await storybookPage.gotoComponent(componentUrl)
})

Then(
  'the component {string} is displayed correctly all supported browsers and viewports',
  async ({ storybookPage, $testInfo }, componentName: string) => {
    if (!chromaticEnabled()) {
      $testInfo.skip(true, 'CHROMATIC_PROJECT_TOKEN unset — skipping Chromatic snapshot')

      return
    }

    const storybookBase = envOr('STORYBOOK_BASE_URL', 'http://127.0.0.1:6006')

    if (!storybookBase) {
      $testInfo.skip(true, 'STORYBOOK_BASE_URL unset')

      return
    }

    await expect(storybookPage.rootElement).toBeVisible()
    await takeSnapshot(storybookPage.page, componentName, $testInfo)
  },
)
