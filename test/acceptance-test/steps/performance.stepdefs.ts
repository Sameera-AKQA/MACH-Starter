import { expect } from '@playwright/test'
import { gzipSync } from 'node:zlib'
import type { DataTable } from 'playwright-bdd'

import { Then } from '../fixtures'
import { resolveAutomationBaseURL } from '../support/base-url'

function isLocalDevOrigin(): boolean {
  const base = resolveAutomationBaseURL()

  return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(base)
}

function skipLighthouse(): boolean {
  return (
    process.env.SKIP_LIGHTHOUSE_TESTS?.toLowerCase() === 'true' ||
    (isLocalDevOrigin() && process.env.FORCE_LIGHTHOUSE_ON_LOCAL_DEV?.toLowerCase() !== 'true')
  )
}

function thresholdOverrides(): Record<string, number> {
  const envMap: Record<string, string | undefined> = {
    performance: process.env.LIGHTHOUSE_MIN_PERFORMANCE_SCORE ?? process.env.MIN_LH_PERF_SCORE,
    accessibility: process.env.LIGHTHOUSE_MIN_ACCESSIBILITY_SCORE ?? process.env.MIN_LH_ACCESSIBILITY_SCORE,
    'best-practices': process.env.LIGHTHOUSE_MIN_BEST_PRACTICES_SCORE,
    seo: process.env.LIGHTHOUSE_MIN_SEO_SCORE,
  }
  const overrides: Record<string, number> = {}

  for (const [key, raw] of Object.entries(envMap)) {
    if (raw != null && raw.trim() !== '') {
      overrides[key] = Number.parseFloat(raw) * 100
    }
  }

  return overrides
}

Then(
  /^the lighthouse audit should pass with the following scores$/,
  async ({ basePage, $testInfo }, threshold: DataTable) => {
    if (skipLighthouse()) {
      $testInfo.skip(
        true,
        'Lighthouse skipped (SKIP_LIGHTHOUSE_TESTS or local dev without FORCE_LIGHTHOUSE_ON_LOCAL_DEV)',
      )

      return
    }

    const { playAudit } = await import('playwright-lighthouse')
    const { ReportGenerator } = await import('lighthouse/report/generator/report-generator.js')
    const authHeader = basePage.getVercelBypassAuth()
    const tableThresholds = Object.fromEntries(
      Object.entries(threshold.rowsHash()).map(([key, value]) => [key, Number(value)]),
    )
    const envOverrides = thresholdOverrides()
    const thresholds: Record<string, number> = { ...tableThresholds }

    for (const [key, value] of Object.entries(envOverrides)) {
      thresholds[key] = value
    }

    const result = await playAudit({
      page: basePage.page,
      ignoreError: true,
      thresholds,
      opts: {
        maxWaitForFcp: 15 * 1000,
        maxWaitForLoad: 35 * 1000,
        formFactor: 'desktop',
        throttling: {
          rttMs: 40,
          throughputKbps: 10 * 1024,
          cpuSlowdownMultiplier: 1,
          requestLatencyMs: 0,
          downloadThroughputKbps: 0,
          uploadThroughputKbps: 0,
        },
        screenEmulation: {
          mobile: false,
          width: 1350,
          height: 940,
          deviceScaleFactor: 1,
          disabled: false,
        },
        extraHeaders: authHeader
          ? {
              'x-vercel-protection-bypass': authHeader,
            }
          : undefined,
        skipAudits: ['uses-http2', 'bf-cache'],
      },
      port: 9222,
    })

    if (!Array.isArray(result.report)) {
      await $testInfo.attach('lighthouse-report.html', {
        body: ReportGenerator.generateReportHtml(result.lhr),
        contentType: 'text/html',
      })
    }

    const devtoolsLog = gzipSync(JSON.stringify(result.artifacts.DevtoolsLog))

    await $testInfo.attach('lighthouse.devtoolslog.json.gz', {
      body: devtoolsLog,
      contentType: 'application/gzip',
    })

    const trace = gzipSync(JSON.stringify(result.artifacts.Trace))

    await $testInfo.attach('lighthouse.trace.json.gz', {
      body: trace,
      contentType: 'application/gzip',
    })

    expect(result.comparisonError).toBeFalsy()
  },
)
