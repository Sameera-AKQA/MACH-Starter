import { Category, ImageData } from './base'
import { EnquiryFormProps } from './forms'
import { ArticleListing, ContactDetailsProps, PageComponent, RelatedContentProps } from './page-component'
import { WithPreviewDetails } from './preview'

export type PageContentType = 'landingPage' | 'article' | 'newsLandingPage'

export interface GetSlugs {
  (pageContentType: PageContentType, locales: readonly string[]): Promise<Record<string, string[]>>
}

export interface GetPageCount {
  (
    pageContentType: PageContentType,
    locale: string,
    pageSize: number,
    categoryKey?: string,
    draftMode?: boolean,
    previewHash?: string,
  ): Promise<PageCountResult>
}

export interface PageCountResult {
  pageCount: number
  totalCount: number
}

export interface PageUrlData {
  locale: string
  slug: string
}

export interface SeoData {
  title: string
  description: string
  keywords: string
  image?: ImageData
  noIndex: boolean
}

export interface PageData extends PageUrlData, WithPreviewDetails {
  id: string
  title: string
  alternates: PageUrlData[]
  seo: SeoData
}

export interface LandingPageData extends PageData {
  components: PageComponent[]
}

export interface GetLandingPage {
  (
    slug: string,
    locale: string,
    locales: readonly string[],
    draftMode?: boolean,
    previewHash?: string,
  ): Promise<LandingPageData | undefined>
}

export interface ArticlePageData extends PageData {
  publishedDate: string
  author: string
  intro: string
  components: PageComponent[]
  relatedContent?: RelatedContentProps
  category?: Category
}

export interface GetArticlePage {
  (
    slug: string,
    locale: string,
    locales: readonly string[],
    draftMode?: boolean,
    previewHash?: string,
  ): Promise<ArticlePageData | undefined>
}

export interface NewsLandingPageData extends PageData {
  categories: Category[]
  articles: ArticleListing[]
  pageCount: number
  currentPageNumber: number
  totalArticleCount: number
  currentCategoryKey?: string
}

interface NewsLandingPageIndexedData extends NewsLandingPageData {
  components: PageComponent[]
}

export interface GetNewsLandingPage {
  (
    locale: string,
    locales: readonly string[],
    pageNumber: number,
    categoryKey?: string,
    draftMode?: boolean,
    previewHash?: string,
  ): Promise<NewsLandingPageData | undefined>
}

export interface SitemapPageData {
  id: string
  alternates: PageUrlData[]
}
export interface GetSitemap {
  (contentTypes: PageContentType[], locales: readonly string[]): AsyncGenerator<SitemapPageData>
}
export interface ContactUsPageData extends PageData {
  components: PageComponent[]
  enquiryForm: EnquiryFormProps
  contactDetails?: ContactDetailsProps
}

export interface GetContactUsPage {
  (
    locale: string,
    locales: readonly string[],
    draftMode?: boolean,
    previewHash?: string,
  ): Promise<ContactUsPageData | undefined>
}

export type IndexingPageData = LandingPageData | ArticlePageData | NewsLandingPageIndexedData | ContactUsPageData
