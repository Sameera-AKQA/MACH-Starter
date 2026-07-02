import { test as chromaticTest } from '@chromatic-com/playwright'
import { mergeTests } from '@playwright/test'
import { createBdd, test as bddTest } from 'playwright-bdd'

import { registerChromaticTrustedTypesPolicy } from '../support/chromatic-trusted-types'
import { BasePage } from './base-page'
import { HomePage } from './pages/home-page'
import { StorybookPage } from './pages/storybook-page'

type AutomationFixtures = {
  basePage: BasePage
  homePage: HomePage
  storybookPage: StorybookPage
}

export const test = mergeTests(chromaticTest, bddTest).extend<AutomationFixtures>({
  basePage: async ({ page, context }, use) => {
    await use(new BasePage(page, context))
  },
  homePage: async ({ page, context }, use) => {
    await use(new HomePage(page, context))
  },
  storybookPage: async ({ page, context }, use) => {
    await registerChromaticTrustedTypesPolicy(context)
    await use(new StorybookPage(page, context))
  },
  disableAutoSnapshot: true,
})

export const { Given, When, Then } = createBdd(test)
