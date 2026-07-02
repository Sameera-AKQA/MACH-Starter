import { type Locator, type BrowserContext, type Page } from '@playwright/test'

import { BasePage } from '../base-page'

/**
 * Home and shared layout interactions used across smoke and journey scenarios.
 */
export class HomePage extends BasePage {
  readonly main: Locator

  constructor(page: Page, context: BrowserContext) {
    super(page, context)
    this.main = page.getByRole('main')
  }

  async gotoHome(): Promise<void> {
    await this.goto('/')
  }
}
