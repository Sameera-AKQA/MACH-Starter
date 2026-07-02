import AxeBuilder from '@axe-core/playwright'
import { expect } from '@playwright/test'

import { Then } from '../fixtures'

Then('the page should not have critical or serious axe violations in main', async ({ page }) => {
  const builder = new AxeBuilder({ page }).include('main').exclude('iframe').disableRules(['color-contrast'])

  const results = await builder.analyze()

  const bad = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')

  expect(bad).toStrictEqual([])
})
