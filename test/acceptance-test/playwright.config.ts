import { defineConfig, devices } from '@playwright/test'
import path from 'node:path'
import { cucumberReporter, defineBddProject } from 'playwright-bdd'

import {
  playwrightDedicatedServerPort,
  resolveAutomationBaseURL,
  usePlaywrightManagedWebServer,
} from './support/base-url'
import { vercelProtectionBypassHeaders } from './utils/vercel-bypass'

const bddSteps = ['./steps/**/*.ts', './fixtures/index.ts']

const acceptanceDesktop = defineBddProject({
  name: 'acceptance-test-desktop',
  features: './features/**/*.feature',
  steps: bddSteps,
  tags: 'not @lighthouse and not @storybook',
})

const acceptanceMobile = defineBddProject({
  name: 'acceptance-test-mobile',
  features: './features/**/*.feature',
  steps: bddSteps,
  tags: 'not @lighthouse and not @storybook',
})

const lighthouseProject = defineBddProject({
  name: 'lighthouse-test',
  features: './features/**/*.feature',
  steps: bddSteps,
  tags: '@lighthouse',
})

const storybookDesktop = defineBddProject({
  name: 'storybook-desktop',
  features: './features/**/*.feature',
  steps: bddSteps,
  tags: '@storybook',
})

const storybookMobile = defineBddProject({
  name: 'storybook-mobile',
  features: './features/**/*.feature',
  steps: bddSteps,
  tags: '@storybook',
})

const baseURL = resolveAutomationBaseURL()
const isLocalDevTarget = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i.test(baseURL)
const isRemoteDeploymentTarget = !isLocalDevTarget
const repoRoot = path.join(__dirname, '..', '..')

/** CI / Storybook visual: 6 workers; local Next dev: 1; other local: 2. Override with PLAYWRIGHT_WORKERS. */
function resolveWorkers(): number {
  const explicit = process.env.PLAYWRIGHT_WORKERS?.trim()

  if (explicit) {
    const parsed = Number(explicit)

    if (!Number.isNaN(parsed) && parsed > 0) {
      return parsed
    }
  }

  if (process.env.CI) {
    // Fewer workers against remote previews reduces cold-start navigation timeouts.
    return isRemoteDeploymentTarget ? 3 : 6
  }

  if (isLocalDevTarget) {
    return 1
  }

  return 2
}

const protectionBypassHeaders = vercelProtectionBypassHeaders()

export default defineConfig({
  ...(usePlaywrightManagedWebServer()
    ? {
        webServer: {
          command: `yarn workspace web generate:stubs && yarn workspace web exec next dev -- -p ${playwrightDedicatedServerPort()} -H 127.0.0.1`,
          cwd: repoRoot,
          url: baseURL,
          reuseExistingServer: !process.env.CI,
          timeout: 180_000,
        },
      }
    : {}),
  forbidOnly: Boolean(process.env.CI),
  fullyParallel: true,
  workers: resolveWorkers(),
  reporter: [
    [process.env.CI ? 'line' : 'list'],
    cucumberReporter('html', { outputFile: 'cucumber-report.html' }),
    ['html', { open: 'never', outputFolder: 'playwright-report/html' }],
  ],
  retries: process.env.CI ? 1 : 0,
  timeout: 90_000,
  expect: {
    timeout: 20_000,
  },
  use: {
    baseURL,
    headless: true,
    screenshot: { mode: 'on', fullPage: true },
    video: 'on-first-retry',
    trace: 'on-first-retry',
    actionTimeout: 25_000,
    navigationTimeout: 25_000,
    ...(protectionBypassHeaders ? { extraHTTPHeaders: protectionBypassHeaders } : {}),
  },

  projects: [
    {
      ...acceptanceDesktop,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1200, height: 800 },
      },
    },
    {
      ...acceptanceMobile,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 375, height: 667 },
      },
    },
    {
      ...lighthouseProject,
      fullyParallel: false,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--remote-debugging-port=9222'],
        },
      },
    },
    {
      ...storybookDesktop,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1200, height: 800 },
      },
    },
    {
      ...storybookMobile,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 375, height: 667 },
      },
    },
  ],
})
