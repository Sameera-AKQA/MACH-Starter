import type { PreviewDetails } from '@repo/core/types/preview'

const loadGetPreviewEditTags = (cmsProvider: string) => {
  jest.resetModules()
  jest.doMock('@repo/core/config/environment', () => ({
    CMS_PROVIDER: cmsProvider,
  }))

  const { getPreviewEditTags } = jest.requireActual<typeof import('./live-preview')>('./live-preview')
  return getPreviewEditTags
}

describe('getPreviewEditTags', () => {
  describe('contentful', () => {
    const getPreviewEditTags = loadGetPreviewEditTags('contentful')

    it('returns contentful tags when entryId is provided', () => {
      expect(getPreviewEditTags({ entryId: 'entry-123' }, 'title')).toEqual({
        'data-contentful-entry-id': 'entry-123',
        'data-contentful-field-id': 'title',
      })
    })

    it('returns an empty object when entryId is missing', () => {
      expect(getPreviewEditTags({}, 'title')).toEqual({})
    })

    it('returns an empty object when previewDetails is undefined', () => {
      expect(getPreviewEditTags(undefined, 'title')).toEqual({})
    })
  })

  describe('kontent.ai', () => {
    const getPreviewEditTags = loadGetPreviewEditTags('kontent.ai')

    it('returns kontent tags when entryId is provided', () => {
      expect(getPreviewEditTags({ entryId: 'item-123' }, 'title')).toEqual({
        'data-kontent-item-id': 'item-123',
        'data-kontent-element-codename': 'title',
      })
    })

    it('maps camelCase field ids to snake_case codenames', () => {
      expect(getPreviewEditTags({ entryId: 'item-123' }, 'emailInputPlaceholder')).toEqual({
        'data-kontent-item-id': 'item-123',
        'data-kontent-element-codename': 'email_input_placeholder',
      })
    })

    it('returns an empty object when entryId is missing', () => {
      expect(getPreviewEditTags({}, 'title')).toEqual({})
    })
  })

  describe('contentstack', () => {
    const getPreviewEditTags = loadGetPreviewEditTags('contentstack')

    it('returns contentstack tags when editTags contain the field', () => {
      const previewDetails: PreviewDetails = {
        editTags: { $: { title: { 'data-cslp': 'landing_page.uid.en-us.title' } } },
      }

      expect(getPreviewEditTags(previewDetails, 'title')).toEqual({
        'data-cslp': 'landing_page.uid.en-us.title',
      })
    })

    it('returns contentstack tags without requiring entryId', () => {
      const previewDetails: PreviewDetails = {
        entryId: 'item-123',
        editTags: { $: { title: { 'data-cslp': 'landing_page.uid.en-us.title' } } },
      }

      expect(getPreviewEditTags(previewDetails, 'title')).toEqual({
        'data-cslp': 'landing_page.uid.en-us.title',
      })
    })

    it('returns an empty object when the field tag is not found', () => {
      expect(getPreviewEditTags({ editTags: { $: {} } }, 'title')).toEqual({})
    })

    it('returns an empty object when editTags are missing', () => {
      expect(getPreviewEditTags({}, 'title')).toEqual({})
    })
  })

  describe('unknown provider', () => {
    const getPreviewEditTags = loadGetPreviewEditTags('')

    it('returns an empty object', () => {
      expect(getPreviewEditTags({ entryId: 'entry-123' }, 'title')).toEqual({})
    })
  })
})
