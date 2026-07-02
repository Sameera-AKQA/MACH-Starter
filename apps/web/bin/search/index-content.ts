import { algoliasearch } from 'algoliasearch'
import minimist from 'minimist'

import '../setup-env'

import { LOCALES } from '@repo/core/config/locales'
import camelize from '@repo/core/utils/camelize'
import { isLocale } from '@repo/core/utils/locales'
import { getIndexName } from '@repo/core/utils/search'

import { contentAdapter } from '@app/lib/config/content'

interface Args {
  publishedSince?: string
  locales?: string
}

const args = camelize(
  minimist<Args>(process.argv.slice(2), {
    string: ['publishedSince', 'locales'],
    alias: {
      'published-since': 'publishedSince',
      published: 'publishedSince',
      from: 'publishedSince',
      locale: 'locales',
    },
  }) as Args,
)

const publishedSince = args.publishedSince ? new Date(args.publishedSince) : undefined
if (publishedSince && isNaN(publishedSince.valueOf())) {
  abort('Invalid from date')
}

let locales = args.locales
  ?.split(',')
  .map((locale) => locale.trim())
  .filter(isLocale)
if (!locales?.length) {
  locales = undefined
}

void indexContent({ publishedSince, locales })

interface IndexContentOptions {
  publishedSince?: Date
  locales?: readonly string[]
}

async function indexContent({ publishedSince, locales = LOCALES }: IndexContentOptions) {
  try {
    console.log(
      publishedSince ? `Indexing content updated since ${publishedSince.toISOString()}` : 'Indexing all content',
      locales ? `in ${locales.join(', ')}` : '',
    )

    const appId = getEnv('NEXT_PUBLIC_ALGOLIA_APP_ID')
    const apiKey = getEnv('ALGOLIA_API_KEY')

    const client = algoliasearch(appId, apiKey)

    const landingPages = await contentAdapter.getLandingPagesForIndexing(LOCALES, { publishedSince })
    const articles = await contentAdapter.getArticlePagesForIndexing(LOCALES, { publishedSince })
    const newsLandingPage = await contentAdapter.getNewsLandingPageForIndexing(LOCALES, { publishedSince })
    const contactUsPage = await contentAdapter.getContactUsPageForIndexing(LOCALES, { publishedSince })
    // TODO: add get updated content for indexing function

    for (const locale of locales) {
      const indexName = getIndexName(locale)
      const objects = [...landingPages[locale], ...articles[locale], newsLandingPage[locale], contactUsPage[locale]]
      console.log('Indexing', objects.length, 'object(s) for locale', locale)

      if (objects.length) {
        // If we have no from date, we're indexing everything (replace all objects)
        if (!publishedSince) {
          await client.replaceAllObjects({ indexName, objects: objects as unknown as Record<string, unknown>[] })
        } else {
          // Otherwise, save/update objects
          await client.saveObjects({ indexName, objects: objects as unknown as Record<string, unknown>[] })
        }
      }

      objects.forEach(({ objectID, title }) => console.log('\tIndexed', objectID, title))
    }
  } catch (error) {
    console.error('Error indexing content', error)
  }
}

function getEnv(key: string) {
  const value = process.env[key]
  if (!value) {
    abort(`Missing environment variable ${key}`)
  }
  return value
}

function abort(error: string): never {
  console.warn(`ERROR: ${error}`)
  process.exit(1)
}
