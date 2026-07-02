import { sleep } from 'k6'
import { parseHTML } from 'k6/html'
import { RefinedResponse, ResponseType } from 'k6/http'

import { path, randomThink } from '../../lib/config.ts'
import { getPage } from '../../lib/http.ts'

// Resolve a news article path. Prefer an explicit env override, then a dated
// article link, otherwise the first link below the news listing root. Scraping
// keeps the journey valid as content changes.
function resolveArticlePath(landingRes: RefinedResponse<ResponseType | undefined>): string | null {
  if (__ENV.NEWS_ARTICLE_PATH) return __ENV.NEWS_ARTICLE_PATH

  try {
    const hrefs = parseHTML(String(landingRes.body || ''))
      .find('a')
      .toArray()
      .map((a) => a.attr('href') || '')
      .filter((href) => /\/news\/[^/?#]+/.test(href))

    // Prefer a dated article path (e.g. /news/2026/05/<slug>).
    const dated = hrefs.find((href) => /\/news\/\d{4}\//.test(href))
    return dated || hrefs[0] || null
  } catch (_e) {
    return null
  }
}

// Journey: Home -> News landing -> Article, with think time between steps.
export function browseNews(): void {
  getPage(path('/'), 'home')
  sleep(randomThink())

  const landing = getPage(path('/news'), 'news-landing')
  sleep(randomThink())

  const articlePath = resolveArticlePath(landing)
  if (articlePath) {
    getPage(articlePath, 'news-article')
    sleep(randomThink())
  }
}
