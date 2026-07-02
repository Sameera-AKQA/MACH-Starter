import { expect } from '@playwright/test'

import { Given, Then } from '../fixtures'
import { contactPagePath, newsPagePath } from '../support/routes'

Given('I open path {string}', async ({ basePage }, pathParam: string) => {
  await basePage.goto(pathParam)
})

Given('I open the configured news listing path', async ({ basePage }) => {
  await basePage.goto(newsPagePath())
})

Given('I open the configured contact page path', async ({ basePage }) => {
  await basePage.goto(contactPagePath())
})

Then('I should see the main landmark', async ({ homePage }) => {
  await expect(homePage.main).toBeVisible({ timeout: 30_000 })
})

Then('I should see at least one content link in main', async ({ homePage }) => {
  await expect(homePage.main.getByRole('link').first()).toBeVisible({ timeout: 25_000 })
})

Then('I should see the contact enquiry form', async ({ homePage }) => {
  const main = homePage.main

  await expect(main.locator('form')).toBeVisible({ timeout: 25_000 })
  await expect(main.getByRole('textbox').first()).toBeVisible({ timeout: 25_000 })
  await expect(main.getByRole('button', { name: /submit/i })).toBeVisible({ timeout: 25_000 })
})
