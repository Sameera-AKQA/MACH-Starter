/* eslint-disable camelcase */
import { ContentTypeModels } from '@kontent-ai/management-sdk'

import { ComponentExternalIds, PageExternalIds, ContentGroupNames } from '../constants/constants'
import { CUSTOM_ELEMENTS_URL } from '../constants/environments'
import { apiClient } from './api-client'

const getAllPagesForReferenceLink = (): { external_id: string }[] => {
  const pages = []
  for (const page of Object.values(PageExternalIds)) {
    if (page === PageExternalIds.notFoundPage) continue
    pages.push({
      external_id: page,
    })
  }
  return pages
}

const migration = async (): Promise<void> => {
  console.log('Creating All Component Content Types...')

  const allPagesToReference = getAllPagesForReferenceLink()

  const singleImageData: ContentTypeModels.IAddContentTypeData = {
    name: 'Single Image',
    codename: 'single_image',
    external_id: ComponentExternalIds.singleImage,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'single-image-content',
      },
    ],
    elements: [
      {
        name: 'Image',
        codename: 'image',
        external_id: 'single-image-image',
        type: 'asset',
        is_required: true,
        allowed_file_types: 'adjustable',
        asset_count_limit: {
          condition: 'exactly',
          value: 1,
        },
        content_group: {
          external_id: 'single-image-content',
        },
      },
      {
        name: 'With Caption',
        codename: 'with_caption',
        external_id: 'single-image-with-caption',
        type: 'multiple_choice',
        mode: 'single',
        options: [
          {
            name: 'Yes',
            codename: 'yes',
            external_id: 'single-image-with-caption-yes',
          },
          {
            name: 'No',
            codename: 'no',
            external_id: 'single-image-with-caption-no',
          },
        ],
        default: {
          global: {
            value: [{ external_id: 'single-image-with-caption-no' }],
          },
        },
        is_required: true,
        content_group: {
          external_id: 'single-image-content',
        },
      },
      {
        name: 'Caption',
        codename: 'caption',
        external_id: 'single-image-caption',
        type: 'text',
        is_required: false,
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
        content_group: {
          external_id: 'single-image-content',
        },
      },
      {
        name: 'Aspect Ratio',
        codename: 'aspect_ratio',
        external_id: 'single-image-aspect-ratio',
        type: 'multiple_choice',
        mode: 'single',
        options: [
          {
            name: 'original',
            codename: 'original',
            external_id: 'single-image-aspect-ratio-original',
          },
          {
            name: '16:9',
            codename: 'n16_9',
            external_id: 'single-image-aspect-ratio-n16_9',
          },
          {
            name: '3:2',
            codename: 'n3_2',
            external_id: 'single-image-aspect-ratio-n3_2',
          },
          {
            name: '1:1',
            codename: 'n1_1',
            external_id: 'single-image-aspect-ratio-n1_1',
          },
        ],
        default: {
          global: {
            value: [{ external_id: 'single-image-aspect-ratio-original' }],
          },
        },
        is_required: false,
        content_group: {
          external_id: 'single-image-content',
        },
      },
    ],
  }

  const combinedLinkFieldData: ContentTypeModels.IAddContentTypeData = {
    name: 'Combined Link Field',
    codename: 'combined_link_field',
    external_id: ComponentExternalIds.combinedLinkField,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'combined-link-field-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'combined-link-field-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'combined-link-field-content' },
      },
      {
        name: 'Reference Link',
        codename: 'reference_link',
        external_id: 'combined-link-field-reference-link',
        type: 'modular_content',
        is_required: false,
        item_count_limit: {
          value: 1,
          condition: 'exactly',
        },
        allowed_content_types: allPagesToReference,
        content_group: {
          external_id: 'combined-link-field-content',
        },
      },
      {
        name: 'External Link',
        codename: 'external_link',
        external_id: 'combined-link-field-external-link',
        type: 'text',
        is_required: false,
        validation_regex: {
          regex:
            '^(https?://(?:www\\.|(?!www)))?[a-z0-9]{1,63}([\\-\\.]{1}[a-z0-9]{1,63})*\\.[a-z]{2,63}(:[0-9]{1,5})?(/\\S*)?$',
          validation_message: 'Enter a valid web URL, e,g https://example.org',
          is_active: true,
        },
        content_group: {
          external_id: 'combined-link-field-content',
        },
      },
      {
        name: 'File',
        codename: 'file',
        external_id: 'combined-link-field-file',
        type: 'asset',
        is_required: false,
        allowed_file_types: 'any',
        asset_count_limit: {
          value: 1,
          condition: 'exactly',
        },
        content_group: {
          external_id: 'combined-link-field-content',
        },
      },
    ],
  }

  // Feature Item
  const featureItemData: ContentTypeModels.IAddContentTypeData = {
    name: 'Feature Item',
    codename: 'feature_item',
    external_id: ComponentExternalIds.featureItem,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'feature-item-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'feature-item-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'feature-item-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'feature-item-body',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'feature-item-content' },
      },
      {
        name: 'Image',
        codename: 'image',
        external_id: 'feature-item-image',
        type: 'asset',
        allowed_file_types: 'adjustable',
        is_required: true,
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'feature-item-content' },
      },
      {
        name: 'Link',
        codename: 'link',
        external_id: 'feature-item-link',
        type: 'modular_content',
        is_required: false,
        item_count_limit: { value: 1, condition: 'exactly' },
        allowed_content_types: [{ external_id: ComponentExternalIds.combinedLinkField }],
        content_group: { external_id: 'feature-item-content' },
      },
    ],
  }

  // Features
  const featuresData: ContentTypeModels.IAddContentTypeData = {
    name: 'Features',
    codename: 'features',
    external_id: ComponentExternalIds.features,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'features-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'features-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'features-content' },
      },
      {
        name: 'Layout',
        codename: 'layout',
        external_id: 'features-layout',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'Columns', codename: 'columns', external_id: 'features-layout-columns' },
          { name: 'Stacked', codename: 'stacked', external_id: 'features-layout-stacked' },
        ],
        default: {
          global: {
            value: [{ external_id: 'features-layout-columns' }],
          },
        },
        content_group: { external_id: 'features-content' },
      },
      {
        name: 'Items',
        codename: 'items',
        external_id: 'features-items',
        type: 'modular_content',
        is_required: true,
        item_count_limit: { value: 1, condition: 'at_least' },
        allowed_content_types: [{ external_id: ComponentExternalIds.featureItem }],
        content_group: { external_id: 'features-content' },
      },
    ],
  }

  // Footer
  const footerData: ContentTypeModels.IAddContentTypeData = {
    name: 'Footer',
    codename: 'footer',
    external_id: ComponentExternalIds.footer,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'footer-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'footer-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          allowedValues: ['Footer'],
          contentTypes: ['footer'],
        }),
        is_required: true,
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Logo',
        codename: 'logo',
        external_id: 'footer-logo',
        type: 'asset',
        is_required: true,
        allowed_file_types: 'any',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Copyright',
        codename: 'copyright',
        external_id: 'footer-copyright',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Mission Statement',
        codename: 'mission_statement',
        external_id: 'footer-mission-statement',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Menu',
        codename: 'menu',
        external_id: 'footer-menu',
        type: 'modular_content',
        is_required: false,
        item_count_limit: { value: 4, condition: 'at_most' },
        allowed_content_types: [{ external_id: ComponentExternalIds.menuGroup }],
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Social Links',
        codename: 'social_links',
        external_id: 'footer-social-links',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.socialLink }],
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Contact Page Link Title',
        codename: 'contact_page_link_title',
        external_id: 'footer-contact-page-link-title',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Privacy Policy Page Link Title',
        codename: 'privacy_policy_page_link_title',
        external_id: 'footer-privacy-policy-page-link-title',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Privacy Policy Page',
        codename: 'privacy_policy_page',
        external_id: 'footer-privacy-policy-page',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: PageExternalIds.landingPage }],
        content_group: { external_id: 'footer-content' },
      },
      {
        name: 'Privacy Policy Link Format',
        codename: 'privacy_policy_link_format',
        external_id: 'footer-privacy-policy-link-format',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'footer-content' },
      },
    ],
  }

  // Header
  const headerData: ContentTypeModels.IAddContentTypeData = {
    name: 'Header',
    codename: 'header',
    external_id: ComponentExternalIds.header,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'header-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'header-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          allowedValues: ['Header'],
          contentTypes: ['header'],
        }),
        is_required: true,
        content_group: { external_id: 'header-content' },
      },
      {
        name: 'Site Name',
        codename: 'site_name',
        external_id: 'header-site-name',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'header-content' },
      },
      {
        name: 'Logo',
        codename: 'logo',
        external_id: 'header-logo',
        type: 'asset',
        is_required: true,
        allowed_file_types: 'any',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'header-content' },
      },
      {
        name: 'Menu',
        codename: 'menu',
        external_id: 'header-menu',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.menuGroup }],
        content_group: { external_id: 'header-content' },
      },
    ],
  }

  // Accordion Item
  const accordionItemData: ContentTypeModels.IAddContentTypeData = {
    name: 'Accordion Item',
    codename: 'accordion_item',
    external_id: ComponentExternalIds.accordionItem,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'accordion-item-content',
      },
    ],
    elements: [
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'accordion-item-heading',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'accordion-item-content' },
      },
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'accordion-item-content-field',
        type: 'rich_text',
        is_required: false,
        allowed_content_types: [],
        allowed_item_link_types: allPagesToReference,
        allowed_blocks: ['text'],
        allowed_formatting: ['bold', 'italic', 'link', 'unstyled'],
        allowed_text_blocks: ['paragraph', 'unordered-list'],
        allowed_table_blocks: [],
        allowed_table_formatting: [],
        allowed_table_text_blocks: [],
        content_group: { external_id: 'accordion-item-content' },
      },
    ],
  }

  // Accordion
  const accordionData: ContentTypeModels.IAddContentTypeData = {
    name: 'Accordion',
    codename: 'accordion',
    external_id: ComponentExternalIds.accordion,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'accordion-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'accordion-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'accordion-content' },
      },
      {
        name: 'Items',
        codename: 'items',
        external_id: 'accordion-items',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.accordionItem }],
        content_group: { external_id: 'accordion-content' },
      },
    ],
  }

  // Banner
  const bannerData: ContentTypeModels.IAddContentTypeData = {
    name: 'Banner',
    codename: 'banner',
    external_id: ComponentExternalIds.banner,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'banner-content',
      },
    ],
    elements: [
      {
        name: 'Type',
        codename: 'type',
        external_id: 'banner-type',
        type: 'multiple_choice',
        mode: 'single',
        is_required: true,
        options: [
          { name: 'Info', codename: 'info', external_id: 'banner-type-info' },
          { name: 'Success', codename: 'success', external_id: 'banner-type-success' },
          { name: 'Warning', codename: 'warning', external_id: 'banner-type-warning' },
          { name: 'Error', codename: 'error', external_id: 'banner-type-error' },
        ],
        default: {
          global: {
            value: [{ external_id: 'banner-type-info' }],
          },
        },
        content_group: { external_id: 'banner-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'banner-body',
        type: 'rich_text',
        is_required: false,
        allowed_content_types: [],
        allowed_item_link_types: allPagesToReference,
        allowed_blocks: ['text'],
        allowed_formatting: ['bold', 'italic', 'link', 'unstyled'],
        allowed_text_blocks: ['paragraph'],
        allowed_table_blocks: [],
        allowed_table_formatting: [],
        allowed_table_text_blocks: [],
        content_group: { external_id: 'banner-content' },
      },
    ],
  }

  // Category
  const categoryData: ContentTypeModels.IAddContentTypeData = {
    name: 'Category',
    codename: 'category',
    external_id: ComponentExternalIds.category,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'category-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'category-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          contentTypes: ['category'],
        }),
        is_required: true,
        content_group: { external_id: 'category-content' },
      },
      {
        name: 'Key',
        codename: 'key',
        external_id: 'category-key',
        type: 'text',
        is_required: true,
        validation_regex: {
          regex: '^[-\\w]+$',
          is_active: true,
          validation_message: 'Key can only contain letters, numbers, and hyphens',
        },
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'category-content' },
        guidelines: 'Will be used for url in News landing page',
      },
      {
        name: 'Link',
        codename: 'link',
        external_id: 'category-link',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.combinedLinkField }],
        item_count_limit: {
          value: 1,
          condition: 'exactly',
        },
        content_group: { external_id: 'category-content' },
      },
    ],
  }

  // News Listing
  const newsListingData: ContentTypeModels.IAddContentTypeData = {
    name: 'News Listing',
    codename: 'news_listing',
    external_id: ComponentExternalIds.newsListing,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'news-listing-content',
      },
    ],
    elements: [
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'news-listing-heading',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'news-listing-content' },
      },
      {
        name: 'Description',
        codename: 'description',
        external_id: 'news-listing-description',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'news-listing-content' },
      },
      {
        name: 'Category',
        codename: 'category',
        external_id: 'news-listing-category',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.category }],
        item_count_limit: {
          value: 1,
          condition: 'exactly',
        },
        content_group: { external_id: 'news-listing-content' },
      },
    ],
  }

  // Newsletter Subscription
  const newsletterSubscriptionData: ContentTypeModels.IAddContentTypeData = {
    name: 'Newsletter Subscription',
    codename: 'newsletter_subscription',
    external_id: ComponentExternalIds.newsletterSubscription,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'newsletter-subscription-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'newsletter-subscription-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Description',
        codename: 'description',
        external_id: 'newsletter-subscription-description',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Email Input Placeholder',
        codename: 'email_input_placeholder',
        external_id: 'newsletter-subscription-email-input-placeholder',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Primary Button Text',
        codename: 'primary_button_text',
        external_id: 'newsletter-subscription-primary-button-text',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Privacy Policy Text',
        codename: 'privacy_policy_text',
        external_id: 'newsletter-subscription-privacy-policy-text',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Privacy Policy Page Link',
        codename: 'privacy_policy_page_link',
        external_id: 'newsletter-subscription-privacy-policy-page-link',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.combinedLinkField }],
        item_count_limit: {
          value: 1,
          condition: 'exactly',
        },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Success Message',
        codename: 'success_message',
        external_id: 'newsletter-subscription-success-message',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
      {
        name: 'Error Message',
        codename: 'error_message',
        external_id: 'newsletter-subscription-error-message',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'newsletter-subscription-content' },
      },
    ],
  }

  // Related Content
  const relatedContentData: ContentTypeModels.IAddContentTypeData = {
    name: 'Related Content',
    codename: 'related_content',
    external_id: ComponentExternalIds.relatedContent,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'related-content-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'related-content-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'related-content-content' },
      },
      {
        name: 'Items',
        codename: 'items',
        external_id: 'related-content-items',
        type: 'modular_content',
        is_required: true,
        item_count_limit: { value: 1, condition: 'at_least' },
        allowed_content_types: [{ external_id: ComponentExternalIds.featureItem }],
        content_group: { external_id: 'related-content-content' },
      },
    ],
  }

  // Rich Text Section
  const richTextSectionData: ContentTypeModels.IAddContentTypeData = {
    name: 'Rich Text Section',
    codename: 'rich_text_section',
    external_id: ComponentExternalIds.richTextSection,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'rich-text-section-content',
      },
    ],
    elements: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'rich-text-section-content-field',
        type: 'rich_text',
        is_required: true,
        allowed_content_types: [],
        allowed_item_link_types: allPagesToReference,
        allowed_blocks: ['text'],
        allowed_formatting: ['bold', 'italic', 'link', 'unstyled'],
        allowed_text_blocks: [],
        allowed_table_blocks: [],
        allowed_table_formatting: [],
        allowed_table_text_blocks: [],
        content_group: { external_id: 'rich-text-section-content' },
      },
      {
        name: 'Image',
        codename: 'image',
        external_id: 'rich-text-section-image',
        type: 'asset',
        is_required: false,
        allowed_file_types: 'adjustable',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'rich-text-section-content' },
      },
      {
        name: 'Image Caption',
        codename: 'image_caption',
        external_id: 'rich-text-section-image-caption',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'rich-text-section-content' },
      },
      {
        name: 'Image Aspect Ratio',
        codename: 'image_aspect_ratio',
        external_id: 'rich-text-section-image-aspect-ratio',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: '16:9', codename: 'n16_9', external_id: 'rich-text-section-image-aspect-ratio-n16_9' },
          { name: '3:2', codename: 'n3_2', external_id: 'rich-text-section-image-aspect-ratio-n3_2' },
          { name: '1:1', codename: 'n1_1', external_id: 'rich-text-section-image-aspect-ratio-n1_1' },
          { name: 'original', codename: 'original', external_id: 'rich-text-section-image-aspect-ratio-original' },
        ],
        default: {
          global: {
            value: [{ external_id: 'rich-text-section-image-aspect-ratio-original' }],
          },
        },
        content_group: { external_id: 'rich-text-section-content' },
      },
      {
        name: 'Image Alignment',
        codename: 'image_alignment',
        external_id: 'rich-text-section-image-alignment',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'right', codename: 'right', external_id: 'rich-text-section-image-alignment-right' },
          { name: 'left', codename: 'left', external_id: 'rich-text-section-image-alignment-left' },
        ],
        default: {
          global: {
            value: [{ external_id: 'rich-text-section-image-alignment-right' }],
          },
        },
        content_group: { external_id: 'rich-text-section-content' },
      },
      {
        name: 'Hide image on mobile?',
        codename: 'hide_image_on_mobile',
        external_id: 'rich-text-section-hide-image-on-mobile',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'Yes', codename: 'yes', external_id: 'rich-text-section-hide-image-on-mobile-yes' },
          { name: 'No', codename: 'no', external_id: 'rich-text-section-hide-image-on-mobile-no' },
        ],
        default: {
          global: {
            value: [{ external_id: 'rich-text-section-hide-image-on-mobile-no' }],
          },
        },
        content_group: { external_id: 'rich-text-section-content' },
      },
    ],
  }

  // Rich Text
  const richTextData: ContentTypeModels.IAddContentTypeData = {
    name: 'Rich Text',
    codename: 'rich_text',
    external_id: ComponentExternalIds.richText,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'rich-text-content',
      },
    ],
    elements: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'rich-text-content-field',
        type: 'rich_text',
        allowed_content_types: [],
        allowed_item_link_types: allPagesToReference,
        allowed_blocks: ['text', 'images'],
        allowed_formatting: ['bold', 'italic', 'link', 'unstyled'],
        allowed_text_blocks: [
          'paragraph',
          'heading-two',
          'heading-three',
          'heading-four',
          'heading-five',
          'heading-six',
          'unordered-list',
          'ordered-list',
        ],
        allowed_table_blocks: [],
        allowed_table_formatting: [],
        allowed_table_text_blocks: [],
        is_required: false,
        content_group: { external_id: 'rich-text-content' },
      },
    ],
  }

  // Single Video
  const singleVideoData: ContentTypeModels.IAddContentTypeData = {
    name: 'Single Video',
    codename: 'single_video',
    external_id: ComponentExternalIds.singleVideo,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'single-video-content',
      },
    ],
    elements: [
      {
        name: 'Video URL',
        codename: 'video_url',
        external_id: 'single-video-url',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'single-video-content' },
      },
      {
        name: 'Thumbnail',
        codename: 'thumbnail',
        external_id: 'single-video-thumbnail',
        type: 'asset',
        is_required: false,
        allowed_file_types: 'adjustable',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'single-video-content' },
      },
      {
        name: 'Use dark play button?',
        codename: 'display_dark_play_button',
        external_id: 'single-video-dark-play-button',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'Yes', codename: 'yes', external_id: 'single-video-dark-play-button-yes' },
          { name: 'No', codename: 'no', external_id: 'single-video-dark-play-button-no' },
        ],
        default: {
          global: {
            value: [{ external_id: 'single-video-dark-play-button-no' }],
          },
        },
        content_group: { external_id: 'single-video-content' },
      },
      {
        name: 'Autoplay',
        codename: 'autoplay',
        external_id: 'single-video-autoplay',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'Yes', codename: 'yes', external_id: 'single-video-autoplay-yes' },
          { name: 'No', codename: 'no', external_id: 'single-video-autoplay-no' },
        ],
        default: {
          global: {
            value: [{ external_id: 'single-video-autoplay-no' }],
          },
        },
        content_group: { external_id: 'single-video-content' },
      },
      {
        name: 'Loop',
        codename: 'loop',
        external_id: 'single-video-loop',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'Yes', codename: 'yes', external_id: 'single-video-loop-yes' },
          { name: 'No', codename: 'no', external_id: 'single-video-loop-no' },
        ],
        default: {
          global: {
            value: [{ external_id: 'single-video-loop-no' }],
          },
        },
        content_group: { external_id: 'single-video-content' },
      },
    ],
  }

  // Video Carousel
  const videoCarouselData: ContentTypeModels.IAddContentTypeData = {
    name: 'Video Carousel',
    codename: 'video_carousel',
    external_id: ComponentExternalIds.videoCarousel,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'video-carousel-content',
      },
    ],
    elements: [
      {
        name: 'Videos',
        codename: 'videos',
        external_id: 'video-carousel-videos',
        type: 'modular_content',
        is_required: true,
        allowed_content_types: [{ external_id: ComponentExternalIds.singleVideo }],
        content_group: { external_id: 'video-carousel-content' },
      },
    ],
  }

  // Image Carousel
  const imageCarouselData: ContentTypeModels.IAddContentTypeData = {
    name: 'Image Carousel',
    codename: 'image_carousel',
    external_id: ComponentExternalIds.imageCarousel,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'image-carousel-content',
      },
    ],
    elements: [
      {
        name: 'Items',
        codename: 'items',
        external_id: 'image-carousel-items',
        type: 'modular_content',
        is_required: true,
        allowed_content_types: [{ external_id: ComponentExternalIds.imageForCarousel }],
        content_group: { external_id: 'image-carousel-content' },
      },
      {
        name: 'Aspect Ratio',
        codename: 'aspect_ratio',
        external_id: 'image-carousel-aspect-ratio',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'original', codename: 'original', external_id: 'image-carousel-aspect-ratio-original' },
          { name: '16:9', codename: 'n16_9', external_id: 'image-carousel-aspect-ratio-n16_9' },
          { name: '1:1', codename: 'n1_1', external_id: 'image-carousel-aspect-ratio-n1_1' },
          { name: '3:2', codename: 'n3_2', external_id: 'image-carousel-aspect-ratio-n3_2' },
        ],
        default: {
          global: {
            value: [{ external_id: 'image-carousel-aspect-ratio-original' }],
          },
        },
        content_group: { external_id: 'image-carousel-content' },
      },
      {
        name: 'With Caption',
        codename: 'with_caption',
        external_id: 'image-carousel-with-caption',
        type: 'multiple_choice',
        is_required: false,
        mode: 'single',
        options: [
          { name: 'Yes', codename: 'yes', external_id: 'image-carousel-with-caption-yes' },
          { name: 'No', codename: 'no', external_id: 'image-carousel-with-caption-no' },
        ],
        default: {
          global: {
            value: [{ external_id: 'image-carousel-with-caption-no' }],
          },
        },
        content_group: { external_id: 'image-carousel-content' },
      },
    ],
  }

  // Asset Library
  const assetLibraryData: ContentTypeModels.IAddContentTypeData = {
    name: 'Asset Library',
    codename: 'asset_library',
    external_id: ComponentExternalIds.assetLibrary,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'asset-library-content',
      },
    ],
    elements: [
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'asset-library-heading',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'asset-library-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'asset-library-body',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'asset-library-content' },
      },
      {
        name: 'Assets',
        codename: 'assets',
        external_id: 'asset-library-assets',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.assetLibraryItem }],
        content_group: { external_id: 'asset-library-content' },
      },
    ],
  }

  // Asset Library Field
  const assetLibraryItemData: ContentTypeModels.IAddContentTypeData = {
    name: 'Asset Library Item',
    codename: 'asset_library_item',
    external_id: ComponentExternalIds.assetLibraryItem,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'asset-library-item-content',
      },
    ],
    elements: [
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'asset-library-item-heading',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'asset-library-item-content' },
      },
      {
        name: 'File',
        codename: 'file',
        external_id: 'asset-library-item-file',
        type: 'asset',
        is_required: true,
        allowed_file_types: 'any',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'asset-library-item-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'asset-library-item-body',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'asset-library-item-content' },
      },
    ],
  }

  const teamProfileItemData: ContentTypeModels.IAddContentTypeData = {
    name: 'Team Profile Item',
    codename: 'team_profile_item',
    external_id: ComponentExternalIds.teamProfileItem,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'team-profile-item-content',
      },
    ],
    elements: [
      {
        name: 'Name',
        codename: 'name',
        external_id: 'team-profile-item-name',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'team-profile-item-content' },
      },
      {
        name: 'Designation',
        codename: 'designation',
        external_id: 'team-profile-item-designation',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'team-profile-item-content' },
      },
      {
        name: 'Bio',
        codename: 'bio',
        external_id: 'team-profile-item-bio',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'team-profile-item-content' },
      },
      {
        name: 'Picture',
        codename: 'picture',
        external_id: 'team-profile-item-picture',
        type: 'asset',
        is_required: true,
        allowed_file_types: 'any',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'team-profile-item-content' },
      },
      {
        name: 'Link',
        codename: 'link',
        external_id: 'team-profile-item-link',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.combinedLinkField }],
        item_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'team-profile-item-content' },
      },
    ],
  }

  // Team Profiles
  const teamProfilesData: ContentTypeModels.IAddContentTypeData = {
    name: 'Team Profiles',
    codename: 'team_profiles',
    external_id: ComponentExternalIds.teamProfiles,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'team-profiles-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'team-profiles-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'team-profiles-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'team-profiles-body',
        type: 'text',
        is_required: false,
        content_group: { external_id: 'team-profiles-content' },
      },
      {
        name: 'Profiles',
        codename: 'profiles',
        external_id: 'team-profiles-profiles',
        type: 'modular_content',
        is_required: true,
        allowed_content_types: [{ external_id: ComponentExternalIds.teamProfileItem }],
        content_group: { external_id: 'team-profiles-content' },
      },
    ],
  }

  // UI Messages
  const uiMessagesData: ContentTypeModels.IAddContentTypeData = {
    name: 'UI Messages',
    codename: 'ui_messages',
    external_id: ComponentExternalIds.uiMessages,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'ui-messages-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'ui-messages-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          allowedValues: ['UI Messages'],
          contentTypes: ['ui_messages'],
        }),
        is_required: true,
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Language Name',
        codename: 'language_name',
        external_id: 'ui-messages-language-name',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Home',
        codename: 'home',
        external_id: 'ui-messages-home',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'News',
        codename: 'news',
        external_id: 'ui-messages-news',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Breadcrumb Back Link',
        codename: 'breadcrumb_back_link',
        external_id: 'ui-messages-breadcrumb-back-link',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Required Validation Error',
        codename: 'required_validation_error',
        external_id: 'ui-messages-required-validation-error',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        validation_regex: {
          regex: '.*{field}.*',
          validation_message:
            'The error message needs to contain {field}, which will be replaced by the relevant field name.',
          is_active: true,
        },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Pattern Validation Error',
        codename: 'pattern_validation_error',
        external_id: 'ui-messages-pattern-validation-error',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        validation_regex: {
          regex: '.*{field}.*',
          validation_message:
            'The error message needs to contain {field}, which will be replaced by the relevant field name.',
          is_active: true,
        },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Min Length Validation Error',
        codename: 'min_length_validation_error',
        external_id: 'ui-messages-min-length-validation-error',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Max Length Validation Error',
        codename: 'max_length_validation_error',
        external_id: 'ui-messages-max-length-validation-error',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Language Selector Prompt',
        codename: 'language_selector_prompt',
        external_id: 'ui-messages-language-selector-prompt',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Share',
        codename: 'share',
        external_id: 'ui-messages-share',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Tweet',
        codename: 'tweet',
        external_id: 'ui-messages-tweet',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Copy Link',
        codename: 'copy_link',
        external_id: 'ui-messages-copy-link',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Copied to Clipboard',
        codename: 'copied_to_clipboard',
        external_id: 'ui-messages-copied-to-clipboard',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Download link',
        codename: 'download_link',
        external_id: 'ui-messages-download-link',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Read More',
        codename: 'read_more',
        external_id: 'ui-messages-read-more',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Plural days ago',
        codename: 'plural_days_ago',
        external_id: 'ui-messages-plural-days-ago',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'A day ago',
        codename: 'a_day_ago',
        external_id: 'ui-messages-a-day-ago',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Today',
        codename: 'today',
        external_id: 'ui-messages-today',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'By',
        codename: 'by',
        external_id: 'ui-messages-by',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'View all news',
        codename: 'view_all_news',
        external_id: 'ui-messages-view-all-news',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Result',
        codename: 'result',
        external_id: 'ui-messages-result',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Results',
        codename: 'results',
        external_id: 'ui-messages-results',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Search',
        codename: 'search',
        external_id: 'ui-messages-search',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Search results for',
        codename: 'search_results_for',
        external_id: 'ui-messages-search-results-for',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Stats details',
        codename: 'stats_details',
        external_id: 'ui-messages-stats-details',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Filter by category',
        codename: 'filter_by_category',
        external_id: 'ui-messages-filter-by-category',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Filter by type',
        codename: 'filter_by_type',
        external_id: 'ui-messages-filter-by-type',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Article',
        codename: 'article',
        external_id: 'ui-messages-article',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Page',
        codename: 'page',
        external_id: 'ui-messages-page',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Email',
        codename: 'email',
        external_id: 'ui-messages-email',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
      {
        name: 'Load more',
        codename: 'load_more',
        external_id: 'ui-messages-load-more',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'ui-messages-content' },
      },
    ],
  }

  // Interactive Map
  const interactiveMapData: ContentTypeModels.IAddContentTypeData = {
    name: 'Interactive Map',
    codename: 'interactive_map',
    external_id: ComponentExternalIds.interactiveMap,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'interactive-map-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'interactive-map-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'interactive-map-content' },
      },
      {
        name: 'All Locations Label',
        codename: 'all_locations_label',
        external_id: 'interactive-map-all-locations-label',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'interactive-map-content' },
      },
      {
        name: 'Categories',
        codename: 'categories',
        external_id: 'interactive-map-categories',
        type: 'modular_content',
        is_required: true,
        allowed_content_types: [{ external_id: ComponentExternalIds.category }],
        content_group: { external_id: 'interactive-map-content' },
      },
      {
        name: 'Map ID',
        codename: 'map_id',
        external_id: 'interactive-map-map-id',
        type: 'text',
        is_required: false,
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
        content_group: { external_id: 'interactive-map-content' },
      },
    ],
  }

  // Form Field
  const formFieldData: ContentTypeModels.IAddContentTypeData = {
    name: 'Form Field',
    codename: 'form_field',
    external_id: ComponentExternalIds.formField,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'form-field-content',
      },
    ],
    elements: [
      {
        name: 'Label',
        codename: 'label',
        external_id: 'form-field-label',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'form-field-content' },
      },
      {
        name: 'Placeholder',
        codename: 'placeholder',
        external_id: 'form-field-placeholder',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'form-field-content' },
      },
    ],
  }

  // Enquiry Form
  const enquiryFormData: ContentTypeModels.IAddContentTypeData = {
    name: 'Enquiry Form',
    codename: 'enquiry_form',
    external_id: ComponentExternalIds.enquiryForm,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'enquiry-form-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'enquiry-form-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Description',
        codename: 'description',
        external_id: 'enquiry-form-description',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Name Field',
        codename: 'name_field',
        external_id: 'enquiry-form-name-field',
        type: 'modular_content',
        is_required: true,
        item_count_limit: { value: 1, condition: 'exactly' },
        allowed_content_types: [{ external_id: ComponentExternalIds.formField }],
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Email Field',
        codename: 'email_field',
        external_id: 'enquiry-form-email-field',
        type: 'modular_content',
        is_required: true,
        item_count_limit: { value: 1, condition: 'exactly' },
        allowed_content_types: [{ external_id: ComponentExternalIds.formField }],
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Message Field',
        codename: 'message_field',
        external_id: 'enquiry-form-message-field',
        type: 'modular_content',
        is_required: true,
        item_count_limit: { value: 1, condition: 'exactly' },
        allowed_content_types: [{ external_id: ComponentExternalIds.formField }],
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Primary Button Text',
        codename: 'primary_button_text',
        external_id: 'enquiry-form-primary-button-text',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Success Message',
        codename: 'success_message',
        external_id: 'enquiry-form-success-message',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'enquiry-form-content' },
      },
      {
        name: 'Error Message',
        codename: 'error_message',
        external_id: 'enquiry-form-error-message',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'enquiry-form-content' },
      },
    ],
  }

  // Menu Group
  const menuGroupData: ContentTypeModels.IAddContentTypeData = {
    name: 'Menu Group',
    codename: 'menu_group',
    external_id: ComponentExternalIds.menuGroup,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'menu-group-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'menu-group-title',
        type: 'text',
        is_required: true,
        content_group: { external_id: 'menu-group-content' },
      },
      {
        name: 'Items',
        codename: 'items',
        external_id: 'menu-group-items',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.combinedLinkField }],
        content_group: { external_id: 'menu-group-content' },
      },
    ],
  }

  // Social Link
  const socialLinkData: ContentTypeModels.IAddContentTypeData = {
    name: 'Social Link',
    codename: 'social_link',
    external_id: ComponentExternalIds.socialLink,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'social-link-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'social-link-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'social-link-content' },
      },
      {
        name: 'Type',
        codename: 'type',
        external_id: 'social-link-type',
        type: 'multiple_choice',
        is_required: true,
        mode: 'single',
        options: [
          { name: 'facebook', codename: 'facebook', external_id: 'social-link-type-facebook' },
          { name: 'twitter', codename: 'twitter', external_id: 'social-link-type-twitter' },
          { name: 'instagram', codename: 'instagram', external_id: 'social-link-type-instagram' },
          { name: 'youtube', codename: 'youtube', external_id: 'social-link-type-youtube' },
          { name: 'linkedin', codename: 'linkedin', external_id: 'social-link-type-linkedin' },
        ],
        default: {
          global: {
            value: [{ external_id: 'social-link-type-facebook' }],
          },
        },
        content_group: { external_id: 'social-link-content' },
      },
      {
        name: 'Link',
        codename: 'link',
        external_id: 'social-link-link',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'social-link-content' },
        validation_regex: {
          regex: '^(https?://(?:www.|(?!www)))?[a-z0-9]+([-.]{1}[a-z0-9]+).[a-z]{2,5}(:[0-9]{1,5})?(/S)?$',
          is_active: true,
          validation_message: 'Please enter a valid web URL, e,g https://example.org',
        },
      },
    ],
  }

  // Add mapping for Image for carousel
  const imageForCarouselData: ContentTypeModels.IAddContentTypeData = {
    name: 'Image for carousel',
    codename: 'image_for_carousel',
    external_id: ComponentExternalIds.imageForCarousel,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'image-for-carousel-content',
      },
    ],
    elements: [
      {
        name: 'Caption',
        codename: 'caption',
        external_id: 'image-for-carousel-caption',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'image-for-carousel-content' },
      },
      {
        name: 'Image',
        codename: 'image',
        external_id: 'image-for-carousel-image',
        type: 'asset',
        is_required: true,
        allowed_file_types: 'adjustable',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'image-for-carousel-content' },
      },
    ],
  }

  // Generic Embed Component
  const genericEmbedComponentData: ContentTypeModels.IAddContentTypeData = {
    name: 'Generic Embed Component',
    codename: 'generic_embed_component',
    external_id: ComponentExternalIds.genericEmbedComponent,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'generic-embed-component-content',
      },
    ],
    elements: [
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'generic-embed-component-heading',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'generic-embed-component-content' },
      },
      {
        name: 'Url',
        codename: 'url',
        external_id: 'generic-embed-component-url',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        validation_regex: {
          regex:
            '^(https?://(?:www\\.|(?!www)))?[a-z0-9]{1,63}([\\-\\.]{1}[a-z0-9]{1,63})*\\.[a-z]{2,63}(:[0-9]{1,5})?(/\\S*)?$',
          validation_message: 'Enter a valid web URL, e,g https://example.org',
          is_active: true,
        },
        content_group: { external_id: 'generic-embed-component-content' },
      },
    ],
  }

  // Hero
  const heroData: ContentTypeModels.IAddContentTypeData = {
    name: 'Hero',
    codename: 'hero',
    external_id: ComponentExternalIds.hero,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'hero-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'hero-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'hero-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'hero-body',
        type: 'text',
        is_required: true,
        content_group: { external_id: 'hero-content' },
      },
      {
        name: 'Image',
        codename: 'image',
        external_id: 'hero-image',
        type: 'asset',
        is_required: false,
        allowed_file_types: 'adjustable',
        asset_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'hero-content' },
      },
      {
        name: 'Layout',
        codename: 'layout',
        external_id: 'hero-layout',
        type: 'multiple_choice',
        mode: 'single',
        is_required: false,
        options: [
          { name: 'Columns', codename: 'columns', external_id: 'hero-layout-columns' },
          { name: 'Stacked', codename: 'stacked', external_id: 'hero-layout-stacked' },
        ],
        default: {
          global: {
            value: [{ external_id: 'hero-layout-columns' }],
          },
        },
        content_group: { external_id: 'hero-content' },
      },
      {
        name: 'Video',
        codename: 'video',
        external_id: 'hero-video',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.singleVideo }],
        item_count_limit: { value: 1, condition: 'exactly' },
        content_group: { external_id: 'hero-content' },
      },
    ],
  }

  // Contact Details
  const contactDetailsData: ContentTypeModels.IAddContentTypeData = {
    name: 'Contact Details',
    codename: 'contact_details',
    external_id: ComponentExternalIds.contactDetails,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'contact-details-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'contact-details-title',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'contact-details-content' },
      },
      {
        name: 'Social Heading',
        codename: 'social_heading',
        external_id: 'contact-details-social-heading',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'contact-details-content' },
      },
      {
        name: 'Social Links',
        codename: 'social_links',
        external_id: 'contact-details-social-links',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [{ external_id: ComponentExternalIds.socialLink }],
        content_group: { external_id: 'contact-details-content' },
      },
      {
        name: 'Address Heading',
        codename: 'address_heading',
        external_id: 'contact-details-address-heading',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'contact-details-content' },
      },
      {
        name: 'Address',
        codename: 'address',
        external_id: 'contact-details-address',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'contact-details-content' },
      },
      {
        name: 'Email',
        codename: 'email',
        external_id: 'contact-details-email',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 320, applies_to: 'characters' },
        validation_regex: {
          regex:
            '^(?:[a-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
          validation_message: 'Type a valid email address, such as name@example.org',
          is_active: true,
        },
        content_group: { external_id: 'contact-details-content' },
      },
    ],
  }

  // Redirect Entry
  const redirectEntryData: ContentTypeModels.IAddContentTypeData = {
    name: 'Redirect Entry',
    codename: 'redirect_entry',
    external_id: ComponentExternalIds.redirectEntry,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'redirect-entry-content',
      },
    ],
    elements: [
      {
        name: 'Source',
        codename: 'source',
        external_id: 'redirect-entry-source',
        type: 'text',
        is_required: true,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        validation_regex: {
          regex: '^(/[\\w-][\\w.-]*)+(/:slug|/:slug\\*)?$',
          validation_message: 'This should be a path like: /some/path/ or /some/path/:slug or /some/path/:slug*',
          is_active: true,
        },
        content_group: { external_id: 'redirect-entry-content' },
      },
      {
        name: 'Destination',
        codename: 'destination',
        external_id: 'redirect-entry-destination',
        type: 'modular_content',
        is_required: true,
        item_count_limit: {
          value: 1,
          condition: 'exactly',
        },
        allowed_content_types: allPagesToReference,
        content_group: { external_id: 'redirect-entry-content' },
      },
      {
        name: 'Is Permanent Redirect',
        codename: 'is_permanent_redirect',
        external_id: 'redirect-entry-is-permanent-redirect',
        type: 'multiple_choice',
        mode: 'single',
        options: [
          {
            name: 'Yes',
            codename: 'yes',
            external_id: 'redirect-entry-is-permanent-redirect-yes',
          },
          {
            name: 'No',
            codename: 'no',
            external_id: 'redirect-entry-is-permanent-redirect-no',
          },
        ],
        default: {
          global: {
            value: [{ external_id: 'redirect-entry-is-permanent-redirect-no' }],
          },
        },
        is_required: true,
        content_group: { external_id: 'redirect-entry-content' },
      },
    ],
  }

  // Redirect Config

  const redirectConfigData: ContentTypeModels.IAddContentTypeData = {
    name: 'Redirects Config',
    codename: 'redirects_config',
    external_id: ComponentExternalIds.redirectConfig,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'redirects-config-content',
      },
    ],
    elements: [
      {
        name: 'Title',
        codename: 'title',
        external_id: 'redirects-config-title',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/unique-title`,
        json_parameters: JSON.stringify({
          allowedValues: ['Redirects Config'],
          contentTypes: ['redirects_config'],
        }),
        is_required: true,
        content_group: {
          external_id: 'redirects-config-content',
        },
      },
      {
        name: 'Items',
        codename: 'items',
        external_id: 'redirects-config-items',
        type: 'modular_content',
        is_required: false,
        allowed_content_types: [
          {
            external_id: ComponentExternalIds.redirectEntry,
          },
        ],
        content_group: {
          external_id: 'redirects-config-content',
        },
      },
      {
        name: 'Is Enabled',
        codename: 'is_enabled',
        external_id: 'redirects-config-is-enabled',
        type: 'multiple_choice',
        mode: 'single',
        options: [
          {
            name: 'Yes',
            codename: 'yes',
            external_id: 'redirects-config-is-enabled-yes',
          },
          {
            name: 'No',
            codename: 'no',
            external_id: 'redirects-config-is-enabled-no',
          },
        ],
        default: {
          global: {
            value: [{ external_id: 'redirects-config-is-enabled-yes' }],
          },
        },
        is_required: true,
        content_group: { external_id: 'redirects-config-content' },
      },
    ],
  }

  // Map Location
  const mapLocationData: ContentTypeModels.IAddContentTypeData = {
    name: 'Map Location',
    codename: 'map_location',
    external_id: ComponentExternalIds.mapLocation,
    content_groups: [
      {
        name: 'Content',
        codename: ContentGroupNames.content,
        external_id: 'map-location-content',
      },
    ],
    elements: [
      {
        name: 'Category',
        codename: 'category',
        external_id: 'map-location-category',
        type: 'modular_content',
        is_required: true,
        item_count_limit: { value: 1, condition: 'exactly' },
        allowed_content_types: [{ external_id: ComponentExternalIds.category }],
        content_group: { external_id: 'map-location-content' },
      },
      {
        name: 'Position',
        codename: 'position',
        external_id: 'map-location-position',
        type: 'custom',
        source_url: `${CUSTOM_ELEMENTS_URL}/location`,
        is_required: true,
        content_group: { external_id: 'map-location-content' },
        guidelines:
          'Please enter an address and select a location from the address suggestions.\nIf your address is not displayed or not in the suggestion listed, try enter more characters.',
      },
      {
        name: 'Heading',
        codename: 'heading',
        external_id: 'map-location-heading',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'map-location-content' },
      },
      {
        name: 'Body',
        codename: 'body',
        external_id: 'map-location-body',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 50000, applies_to: 'characters' },
        content_group: { external_id: 'map-location-content' },
      },
      {
        name: 'Custom Link Title',
        codename: 'link_title',
        external_id: 'map-location-link-title',
        type: 'text',
        is_required: false,
        maximum_text_length: { value: 256, applies_to: 'characters' },
        content_group: { external_id: 'map-location-content' },
      },
    ],
  }

  const components = [
    singleImageData,
    combinedLinkFieldData,
    featureItemData,
    featuresData,
    footerData,
    headerData,
    accordionItemData,
    accordionData,
    bannerData,
    menuGroupData,
    categoryData,
    newsListingData,
    newsletterSubscriptionData,
    relatedContentData,
    richTextData,
    richTextSectionData,
    singleVideoData,
    videoCarouselData,
    imageCarouselData,
    assetLibraryData,
    assetLibraryItemData,
    teamProfileItemData,
    teamProfilesData,
    uiMessagesData,
    interactiveMapData,
    formFieldData,
    enquiryFormData,
    socialLinkData,
    imageForCarouselData,
    genericEmbedComponentData,
    heroData,
    contactDetailsData,
    redirectEntryData,
    redirectConfigData,
    mapLocationData,
    /* ...other new components... */
  ]

  for (const component of components) {
    try {
      console.log(`Creating content type for component: ${component.name}...`)
      await apiClient
        .addContentType()
        .withData(() => component)
        .toPromise()
      console.log(`Created: ${component.name}`)
    } catch (error) {
      console.error(`Error creating content type "${component.name}":`, error)
    }
  }
}

export default migration
