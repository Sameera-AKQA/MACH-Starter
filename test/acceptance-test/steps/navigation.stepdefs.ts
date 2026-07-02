import { expect } from '@playwright/test'

import { Then, When } from '../fixtures'
import { searchPageUrlPattern } from '../support/search-navigation'

function searchTriggerLabel(): string {
  return process.env.E2E_SEARCH_BUTTON_LABEL ?? 'Search'
}

When('I open the header search interface', async ({ page }) => {
  await page.locator('header nav').getByRole('button', { name: searchTriggerLabel() }).click({ timeout: 15_000 })
  await expect(page.locator('header').getByRole('searchbox')).toBeVisible({ timeout: 10_000 })
})

When('I submit a search query {string}', async ({ page }, query: string) => {
  const search = page.locator('header').getByRole('search')
  const searchbox = search.getByRole('searchbox')
  const submitSearch = async (): Promise<void> => {
    await expect(searchbox).toBeEditable()
    await searchbox.fill(query)
    const submitControl = search.locator('form button[type="submit"]').first()

    const navigation = page.waitForURL(searchPageUrlPattern(), {
      timeout: 45_000,
      waitUntil: 'domcontentloaded',
    })

    if (await submitControl.isVisible()) {
      await Promise.all([navigation, submitControl.click()])
    } else {
      await Promise.all([navigation, searchbox.press('Enter')])
    }
  }

  try {
    await submitSearch()
  } catch {
    await page.locator('header nav').getByRole('button', { name: searchTriggerLabel() }).click({ timeout: 15_000 })
    await expect(searchbox).toBeVisible({ timeout: 10_000 })
    await submitSearch()
  }
})

Then('I should be on the search page', async ({ page }) => {
  await expect(page).toHaveURL(searchPageUrlPattern(), { timeout: 25_000 })
})

Then('I should see search results heading', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 35_000 })
})
