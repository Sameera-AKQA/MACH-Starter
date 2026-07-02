// import { RichTextMark } from '@repo/core/types/rich-text'

export enum PageContentType {
  landingPage = 'landing_page',
  newsLandingPage = 'news_landing_page',
  article = 'article',
  notFoundPage = 'not_found_page',
  contactUsPage = 'contact_us_page',
}

export enum ContentType {
  header = 'header',
  footer = 'footer',
  uiMessages = 'ui_messages',
  mapLocation = 'map_location',
  category = 'category',
  redirectsConfig = 'redirects_config',
}

export type ContentTypes = keyof typeof ContentType
export type PageContentTypes = keyof typeof PageContentType

export const contentTypeMappings = Object.fromEntries(
  Object.entries({ ...PageContentType, ...ContentType }).map(([key, value]) => [value, key]),
)
