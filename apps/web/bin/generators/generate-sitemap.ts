import { appendFile, rm, writeFile } from 'fs/promises'
import path from 'path'
import { exit } from 'process'

import '../setup-env'

import { SITE_ORIGIN } from '@repo/core/config/environment'
import { LOCALES } from '@repo/core/config/locales'
import { ABSOLUTE_WITH_TRAILING_SLASH, buildSiteUrl } from '@repo/core/utils/url'

import { contentAdapter } from '@app/lib/config/content'

import rootdir from '../../rootdir'

async function generateSitemap() {
  const outputPath = path.resolve(rootdir, 'public', 'sitemap.xml')
  console.log(`Generating sitemap...`)

  await rm(outputPath, { force: true })
  const generator = contentAdapter.getSitemap(['landingPage', 'article'], LOCALES)
  const append = async (data: string) => appendFile(outputPath, data, 'utf-8')

  await append(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
`,
  )
  for await (const page of generator) {
    const { alternates } = page
    for (const { locale, slug } of alternates) {
      const loc = buildSiteUrl(slug, locale, ABSOLUTE_WITH_TRAILING_SLASH)
      await append(
        `
  <url>
    <loc>${loc}</loc>`,
      )
      for (const other of alternates) {
        if (other.locale === locale) continue
        const otherUrl = buildSiteUrl(other.slug, other.locale, ABSOLUTE_WITH_TRAILING_SLASH)
        await append(
          `
    <xhtml:link rel="alternate" hreflang="${other.locale}" href="${otherUrl}"/>`,
        )
      }
      await append(
        `
  </url>
`,
      )
    }
  }
  await append(
    `</urlset>
`,
  )

  console.log('Sitemap generated.')
}

async function generateRobotsTxt() {
  const outputPath = path.resolve(rootdir, 'public', 'robots.txt')
  console.log(`Generating robots.txt...`)

  await writeFile(
    outputPath,
    `User-Agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`,
    'utf-8',
  )

  console.log('robots.txt generated.')
}

generateSitemap()
  .then(generateRobotsTxt)
  .catch((error) => {
    console.error(error)
    exit(1)
  })
