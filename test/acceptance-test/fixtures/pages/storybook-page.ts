import { type Locator, type BrowserContext, type Page } from '@playwright/test'

import { envOr } from '../../utils/env'
import { BasePage } from '../base-page'

/**
 * Storybook iframe pages for Chromatic visual regression.
 */
export class StorybookPage extends BasePage {
  readonly rootElement: Locator

  constructor(page: Page, context: BrowserContext) {
    super(page, context)
    this.rootElement = page.locator('#storybook-root')
  }

  override baseUrl(): string {
    return envOr('STORYBOOK_BASE_URL', 'http://127.0.0.1:6006').replace(/\/$/, '')
  }

  async gotoComponent(componentUrl: string): Promise<void> {
    await this.goto(componentUrl)
  }
}
