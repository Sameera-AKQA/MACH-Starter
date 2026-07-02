/* eslint-disable camelcase */
import { ContentTypeModels } from '@kontent-ai/management-sdk'

import { ComponentExternalIds, PageExternalIds, SnippetExternalIds, ContentGroupNames } from '../constants/constants'
import { CUSTOM_ELEMENTS_URL } from '../constants/environments'
import { apiClient } from './api-client'

const migration = async (): Promise<void> => {
  console.log('Creating All Page Content Types...')

  const landingPageData: ContentTypeModels.IAddContentTypeData = {
    name: 'Landing Page',
    codename: 'landing_page',
    external_id: PageExternalIds.landingPage,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'landing-page-content',
      },
      {
        name: 'SEO Metadata',
        codename: ContentGroupNames.seoMetadata,
        external_id: 'landing-page-seo-metadata',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'landing-page-title',
        type: 'text',
        is_required: true,
        content_group: {
          external_id: 'landing-page-content',
        },
      },
      {
        name: 'URL',
        codename: 'slug',
        external_id: 'landing-page-url',
        is_required: true,
        content_group: {
          external_id: 'landing-page-content',
        },
        type: 'url_slug',
        depends_on: {
          element: {
            codename: 'title',
          },
        },
        validation_regex: {
          regex: '^(?!/news(?:/|$))(?!\\/contact-us$)(\\/(?:[a-z0-9-]+(?:[\\/?#]\\S*)?)?)$',
          validation_message:
            'Please provide a valid URL path for the landing page, which should not be /news, /news/... or /contact-us',
          is_active: true,
        },
      },
      {
        name: 'Is URL valid',
        codename: 'is_url_valid',
        external_id: 'landing-page-is-url-valid',
        is_required: true,
        content_group: {
          external_id: 'landing-page-content',
        },
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-url`,
        allowed_elements: [{ codename: 'slug' }],
      },
      {
        name: 'Components',
        codename: 'components',
        external_id: 'landing-page-components',
        type: 'modular_content',
        is_required: false,
        content_group: {
          external_id: 'landing-page-content',
        },
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.features,
          },
          {
            external_id: ComponentExternalIds.hero,
          },
          {
            external_id: ComponentExternalIds.imageCarousel,
          },
          {
            external_id: ComponentExternalIds.richText,
          },
          {
            external_id: ComponentExternalIds.singleImage,
          },
          {
            external_id: ComponentExternalIds.singleVideo,
          },
          {
            external_id: ComponentExternalIds.videoCarousel,
          },
          {
            external_id: ComponentExternalIds.teamProfiles,
          },
          {
            external_id: ComponentExternalIds.genericEmbedComponent,
          },
          {
            external_id: ComponentExternalIds.newsListing,
          },
          {
            external_id: ComponentExternalIds.newsletterSubscription,
          },
          {
            external_id: ComponentExternalIds.interactiveMap,
          },
          {
            external_id: ComponentExternalIds.accordion,
          },
          {
            external_id: ComponentExternalIds.richTextSection,
          },
          {
            external_id: ComponentExternalIds.relatedContent,
          },
          {
            external_id: ComponentExternalIds.banner,
          },
          {
            external_id: ComponentExternalIds.assetLibrary,
          },
        ],
      },
      {
        snippet: {
          external_id: SnippetExternalIds.seoSnippet,
        },
        type: 'snippet',
        content_group: {
          external_id: 'landing-page-seo-metadata',
        },
      },
    ],
  }

  // Contact Us Page
  const contactUsPageData: ContentTypeModels.IAddContentTypeData = {
    name: 'Contact Us Page',
    codename: 'contact_us_page',
    external_id: PageExternalIds.contactUsPage,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'contact-us-page-content',
      },
      {
        name: 'SEO Metadata',
        codename: ContentGroupNames.seoMetadata,
        external_id: 'contact-us-page-seo-metadata',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'contact-us-page-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          allowedValues: ['Contact Us Page'],
          contentTypes: ['contact_us_page'],
        }),
        is_required: true,
        content_group: {
          external_id: 'contact-us-page-content',
        },
      },
      {
        name: 'Components',
        codename: 'components',
        external_id: 'contact-us-page-components',
        type: 'modular_content',
        is_required: true,
        content_group: {
          external_id: 'contact-us-page-content',
        },
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.accordion,
          },
        ],
      },
      {
        name: 'Contact Details',
        codename: 'contact_details',
        external_id: 'contact-us-page-contact-details',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.contactDetails,
          },
        ],
        item_count_limit: { value: 1, condition: 'exactly' },
        content_group: {
          external_id: 'contact-us-page-content',
        },
      },
      {
        name: 'Enquiry Form',
        codename: 'enquiry_form',
        external_id: 'contact-us-page-enquiry-form',
        type: 'modular_content',
        is_required: true,
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.enquiryForm,
          },
        ],
        item_count_limit: { value: 1, condition: 'exactly' },
        content_group: {
          external_id: 'contact-us-page-content',
        },
      },
      {
        snippet: {
          external_id: SnippetExternalIds.seoSnippet,
        },
        type: 'snippet',
        content_group: {
          external_id: 'contact-us-page-seo-metadata',
        },
      },
    ],
  }

  // News Landing Page
  const newsLandingPageData: ContentTypeModels.IAddContentTypeData = {
    name: 'News Landing Page',
    codename: 'news_landing_page',
    external_id: PageExternalIds.newsLandingPage,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'news-landing-page-content',
      },
      {
        name: 'SEO Metadata',
        codename: ContentGroupNames.seoMetadata,
        external_id: 'news-landing-page-seo-metadata',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'news-landing-page-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          contentTypes: ['news_landing_page'],
          allowedValues: ['News Landing Page'],
        }),
        is_required: true,
        content_group: {
          external_id: 'news-landing-page-content',
        },
      },
      {
        snippet: {
          external_id: SnippetExternalIds.seoSnippet,
        },
        type: 'snippet',
        content_group: {
          external_id: 'news-landing-page-seo-metadata',
        },
      },
    ],
  }

  // Article Page
  const articlePageData: ContentTypeModels.IAddContentTypeData = {
    name: 'Article Page',
    codename: 'article',
    external_id: PageExternalIds.article,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'article-page-content',
      },
      {
        name: 'SEO Metadata',
        codename: ContentGroupNames.seoMetadata,
        external_id: 'article-page-seo-metadata',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'article-page-title',
        type: 'text',
        is_required: true,
        content_group: {
          external_id: 'article-page-content',
        },
      },
      {
        name: 'URL',
        codename: 'slug',
        external_id: 'article-page-slug',
        is_required: true,
        content_group: {
          external_id: 'article-page-content',
        },
        type: 'url_slug',
        depends_on: {
          element: {
            codename: 'title',
          },
        },
        validation_regex: {
          regex: '^(\\/news\\/2\\d{3}\\/\\d{2}\\/)[a-zA-Z0-9@:%._\\-\\+~#=]+[^\\s]',
          validation_message: 'Should start from /news/${year}/${month}/${articleId}',
          is_active: true,
        },
      },
      {
        name: 'Is URL valid',
        codename: 'is_url_valid',
        external_id: 'article-page-is-url-valid',
        is_required: true,
        content_group: {
          external_id: 'article-page-content',
        },
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-url`,
        allowed_elements: [{ codename: 'slug' }],
      },
      {
        name: 'Category',
        codename: 'category',
        external_id: 'article-page-category',
        type: 'modular_content',
        is_required: false,
        content_group: {
          external_id: 'article-page-content',
        },
        item_count_limit: { value: 1, condition: 'at_most' },
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.category,
          },
        ],
      },
      {
        name: 'Published Date',
        codename: 'published_date',
        external_id: 'article-page-published-date',
        type: 'date_time',
        is_required: true,
        content_group: {
          external_id: 'article-page-content',
        },
      },
      {
        name: 'Author',
        codename: 'author',
        external_id: 'article-page-author',
        type: 'text',
        is_required: false,
        content_group: {
          external_id: 'article-page-content',
        },
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
      },
      {
        name: 'Intro',
        codename: 'intro',
        external_id: 'article-page-intro',
        type: 'text',
        is_required: false,
        content_group: {
          external_id: 'article-page-content',
        },
        maximum_text_length: {
          value: 50000,
          applies_to: 'characters',
        },
      },
      {
        name: 'Components',
        codename: 'components',
        external_id: 'article-page-components',
        type: 'modular_content',
        is_required: true,
        content_group: {
          external_id: 'article-page-content',
        },
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.imageCarousel,
          },
          {
            external_id: ComponentExternalIds.richText,
          },
          {
            external_id: ComponentExternalIds.singleImage,
          },
          {
            external_id: ComponentExternalIds.singleVideo,
          },
          {
            external_id: ComponentExternalIds.videoCarousel,
          },
        ],
      },
      {
        name: 'Related Content',
        codename: 'related_content',
        external_id: 'article-page-related-content',
        type: 'modular_content',
        is_required: false,
        content_group: {
          external_id: 'article-page-content',
        },
        item_count_limit: { value: 1, condition: 'at_most' },
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.relatedContent,
          },
        ],
      },
      {
        snippet: {
          external_id: SnippetExternalIds.seoSnippet,
        },
        type: 'snippet',
        content_group: {
          external_id: 'article-page-seo-metadata',
        },
      },
    ],
  }

  // Not Found Page
  const notFoundPageData: ContentTypeModels.IAddContentTypeData = {
    name: 'Not Found Page',
    codename: 'not_found_page',
    external_id: PageExternalIds.notFoundPage,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'not-found-page-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'not-found-page-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          allowedValues: ['Page not found'],
          contentTypes: ['not_found_page'],
        }),
        is_required: true,
        content_group: {
          external_id: 'not-found-page-content',
        },
      },
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'not-found-page-heading',
        type: 'text',
        is_required: true,
        content_group: {
          external_id: 'not-found-page-content',
        },
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'not-found-page-body',
        type: 'text',
        is_required: true,
        content_group: {
          external_id: 'not-found-page-content',
        },
        maximum_text_length: {
          value: 1024,
          applies_to: 'characters',
        },
      },
      {
        name: 'Menu',
        codename: 'menu',
        external_id: 'not-found-page-menu',
        type: 'modular_content',
        is_required: false,
        content_group: {
          external_id: 'not-found-page-content',
        },
        item_count_limit: { value: 1, condition: 'at_most' },
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.menuGroup,
          },
        ],
      },
      {
        name: 'Image',
        codename: 'image',
        external_id: 'not-found-page-image',
        type: 'asset',
        is_required: false,
        allowed_file_types: 'adjustable',
        asset_count_limit: { value: 1, condition: 'at_most' },
        content_group: {
          external_id: 'not-found-page-content',
        },
      },
    ],
  }

  const pages = [landingPageData, contactUsPageData, newsLandingPageData, articlePageData, notFoundPageData]

  for (const page of pages) {
    try {
      console.log(`Creating content type for page: ${page.name}...`)
      await apiClient
        .addContentType()
        .withData(() => page)
        .toPromise()
      console.log(`Created: ${page.name}`)
    } catch (error) {
      console.error(`Error creating content type "${page.name}":`, error)
    }
  }
}

export default migration
