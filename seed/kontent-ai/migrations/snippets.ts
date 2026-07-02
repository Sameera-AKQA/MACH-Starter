/* eslint-disable camelcase */
import { ContentTypeSnippetModels } from '@kontent-ai/management-sdk'

import { SnippetExternalIds } from '../constants/constants'
import { apiClient } from './api-client'

const migration = async (): Promise<void> => {
  console.log('Creating All Snippets...')

  const seoSnippetData: ContentTypeSnippetModels.IAddContentTypeSnippetData = {
    name: 'SEO',
    external_id: SnippetExternalIds.seoSnippet,
    elements: [
      {
        name: 'Title',
        type: 'text',
        external_id: 'seo-title',
        is_required: false,
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
      },
      {
        name: 'Description',
        type: 'text',
        external_id: 'seo-description',
        is_required: false,
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
      },
      {
        name: 'Keywords',
        type: 'text',
        external_id: 'seo-keywords',
        maximum_text_length: {
          value: 256,
          applies_to: 'characters',
        },
      },
      {
        name: 'Image',
        type: 'asset',
        external_id: 'seo-image',
        asset_count_limit: {
          value: 1,
          condition: 'at_most',
        },
        allowed_file_types: 'adjustable',
      },
      {
        name: 'Hide from search engines',
        type: 'multiple_choice',
        codename: 'no_index',
        external_id: 'seo-no-index',
        mode: 'single',
        is_required: true,
        is_non_localizable: false,
        options: [
          {
            name: 'Yes',
            external_id: 'seo-no-index-yes',
          },
          {
            name: 'No',
            external_id: 'seo-no-index-no',
          },
        ],
        default: {
          global: {
            value: [{ external_id: 'seo-no-index-no' }],
          },
        },
      },
    ],
  }

  try {
    console.log('Creating SEO snippet...')
    await apiClient
      .addContentTypeSnippet()
      .withData(() => seoSnippetData)
      .toPromise()

    console.log('Content type snippet created successfully')
  } catch (error) {
    console.error('Error creating snippet content type:', error)
  }
}

export default migration
