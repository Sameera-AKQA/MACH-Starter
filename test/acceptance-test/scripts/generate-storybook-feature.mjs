#!/usr/bin/env node
/**
 * Regenerate features/Storybook/storybook.feature from a running Storybook index.json.
 *
 * Usage:
 *   yarn dev:storybook   # in another terminal
 *   node test/acceptance-test/scripts/generate-storybook-feature.mjs
 *
 * Optional: STORYBOOK_BASE_URL=http://127.0.0.1:6006
 */

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { chromaticIgnoredStoryIds, chromaticIgnoredStories } from './chromatic-ignored-stories.mjs'

const scriptDir = dirname(fileURLToPath(import.meta.url))
const featurePath = join(scriptDir, '..', 'features', 'Storybook', 'storybook.feature')
const storybookBase = (process.env.STORYBOOK_BASE_URL ?? 'http://127.0.0.1:6006').replace(/\/$/, '')
const indexUrl = `${storybookBase}/index.json`

function escapeGherkinCell(value) {
  return value.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')
}

const response = await fetch(indexUrl)

if (!response.ok) {
  console.error(`Failed to fetch ${indexUrl}: ${response.status} ${response.statusText}`)
  console.error('Start Storybook first: yarn dev:storybook')
  process.exit(1)
}

const index = await response.json()

const stories = Object.values(index.entries)
  .filter((entry) => entry.type === 'story' && !chromaticIgnoredStoryIds.has(entry.id))
  .sort((a, b) => a.id.localeCompare(b.id))

const rows = stories.map((story) => {
  const url = `/iframe.html?id=${story.id}&viewMode=story`
  const name = escapeGherkinCell(`${story.title} / ${story.name}`)

  return `      | ${url.padEnd(72)} | ${name} |`
})

const feature = `@storybook
Feature: Storybook
  As a developer, I want component libraries in Storybook to render correctly for Chromatic visual regression.

  Scenario Outline: Storybook component renders for visual snapshot
    When I visit the storybook component "<component-url>"
    Then the component "<component-name>" is displayed correctly all supported browsers and viewports

    Examples:
      | component-url                                                          | component-name   |
${rows.join('\n')}
`

writeFileSync(featurePath, feature, 'utf8')

console.log(`Wrote ${stories.length} stories to ${featurePath}`)
console.log(`Ignored ${chromaticIgnoredStories.length} stories (see scripts/chromatic-ignored-stories.mjs)`)
