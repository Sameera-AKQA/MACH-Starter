import { expect, type BrowserContext, type Page } from '@playwright/test'

import { buildAutomationTargetUrl, resolveAutomationBaseURL } from '../support/base-url'
import { resolveVercelProtectionBypass } from '../utils/vercel-bypass'

const AUTH_HINT =
  ' Vercel Deployment Protection: set the bypass for the deployment you are testing (E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL / _CONTENTSTACK / _KONTENT, or VERCEL_AUTOMATION_BYPASS_SECRET). Each Vercel project has its own "Protection Bypass for Automation" secret — see docs/TestAutomation.md.'

const OFFLINE_HINT =
  ' If nothing is listening, start the app (`yarn dev`) or run with PLAYWRIGHT_START_WEBSERVER=true (see docs/TestAutomation.md).'

/**
 * Shared navigation and Vercel bypass for black-box acceptance tests.
 */
export class BasePage {
  constructor(
    readonly page: Page,
    protected readonly context: BrowserContext,
  ) {}

  baseUrl(): string {
    return resolveAutomationBaseURL()
  }

  getVercelBypassAuth(): string {
    return resolveVercelProtectionBypass()
  }

  async goto(path = '/', withCredentials = true): Promise<void> {
    const base = this.baseUrl()
    const url = buildAutomationTargetUrl(base, path)

    if (withCredentials) {
      const bypass = this.getVercelBypassAuth()

      if (bypass !== '') {
        await this.page.setExtraHTTPHeaders({
          'x-vercel-protection-bypass': bypass,
          'x-vercel-set-bypass-cookie': 'true',
        })
      }
    }

    let response: Awaited<ReturnType<Page['goto']>>

    try {
      response = await this.page.goto(url.toString(), {
        timeout: process.env.CI ? 90_000 : 60_000,
        waitUntil: 'domcontentloaded',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)

      throw new Error(
        `navigation to ${path} failed (${message}). Expected a running app at BASE_URL ${base}.${OFFLINE_HINT}${AUTH_HINT}`,
      )
    }

    expect(response, `navigation to ${path} returned no HTTP response`).toBeTruthy()

    const status = response!.status()
    const authWall = await this.page
      .getByRole('heading', { name: 'Authentication Required' })
      .isVisible()
      .catch(() => false)

    if (authWall) {
      throw new Error(`Vercel Deployment Protection blocked ${path} (authentication wall).${AUTH_HINT}`)
    }

    const hint = status >= 400 ? AUTH_HINT : ''

    expect.soft(status, `HTTP ${String(status)} for ${path}.${hint}`).toBeGreaterThanOrEqual(200)
    expect.soft(status, `HTTP ${String(status)} for ${path}.${hint}`).toBeLessThan(400)
  }
}
