import type { ContentAdapter } from '@repo/features/content/types'

import { getArticlePage, getArticlePagesForIndexing } from './get-article-page'
import { getAllCategories } from './get-categories'
import { getContactUsPage, getContactUsPageForIndexing } from './get-contact-us-page'
import { getFooter } from './get-footer'
import { getHeader } from './get-header'
import { getLandingPage, getLandingPagesForIndexing } from './get-landing-page'
import { getNewsLandingPage, getNewsLandingPageForIndexing } from './get-news-landing-page'
import { getNotFound } from './get-not-found'
import { getPageCount } from './get-page-count'
import { getRedirectRules } from './get-redirects'
import { getSitemap } from './get-sitemap'
import { getSlugs } from './get-slugs'
import { getUIMessages } from './get-ui-messages'

export const contentAdapter: ContentAdapter = {
  getArticlePage,
  getArticlePagesForIndexing,
  getAllCategories,
  getContactUsPage,
  getContactUsPageForIndexing,
  getFooter,
  getHeader,
  getLandingPage,
  getLandingPagesForIndexing,
  getNewsLandingPage,
  getNewsLandingPageForIndexing,
  getNotFound,
  getPageCount,
  getRedirectRules,
  getSitemap,
  getSlugs,
  getUIMessages,
}
