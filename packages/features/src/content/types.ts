import {
  Category,
  GetFooter,
  GetHeader,
  GetArticlePage,
  GetContactUsPage,
  GetLandingPage,
  GetNewsLandingPage,
  GetPageCount,
  GetSitemap,
  GetSlugs,
  GetRedirectRules,
  GetNotFound,
  GetPagesForIndexing,
  GetUIMessages,
  GetPageForIndexing,
} from '@repo/core/types'

export type ContentAdapter = Readonly<{
  getArticlePage: GetArticlePage
  getArticlePagesForIndexing: GetPagesForIndexing
  getAllCategories(locale: string): Promise<Category[]>
  getContactUsPage: GetContactUsPage
  getContactUsPageForIndexing: GetPageForIndexing
  getFooter: GetFooter
  getHeader: GetHeader
  getLandingPage: GetLandingPage
  getLandingPagesForIndexing: GetPagesForIndexing
  getNewsLandingPage: GetNewsLandingPage
  getNewsLandingPageForIndexing: GetPageForIndexing
  getNotFound: GetNotFound
  getPageCount: GetPageCount
  getRedirectRules: GetRedirectRules
  getSitemap: GetSitemap
  getSlugs: GetSlugs
  getUIMessages: GetUIMessages
}>
