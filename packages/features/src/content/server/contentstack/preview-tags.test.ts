/* eslint-disable camelcase */
import { camelizeWithEditTags, extractEditTags } from './preview-tags'

jest.mock('@contentstack/utils', () => ({
  addEditableTags: jest.fn(),
}))

const loadApplyPreviewTags = (enablePreview: boolean) => {
  jest.resetModules()
  jest.doMock('@repo/core/config/environment', () => ({
    ENABLE_PREVIEW: enablePreview,
  }))
  jest.doMock('@contentstack/utils', () => ({
    addEditableTags: jest.fn(),
  }))

  const previewTags = jest.requireActual<typeof import('./preview-tags')>('./preview-tags')
  const contentstackUtils = jest.requireMock<{ addEditableTags: jest.Mock }>('@contentstack/utils')

  return {
    applyPreviewTags: previewTags.applyPreviewTags,
    addEditableTags: contentstackUtils.addEditableTags,
  }
}

describe('camelizeWithEditTags', () => {
  it('preserves data-cslp keys inside $ edit tag objects', () => {
    const entry = {
      page_title: 'Test',
      components: [
        {
          hero: {
            hero_title: 'Hero',
            $: {
              hero_title: { 'data-cslp': 'landing_page.uid.en-us.components__0.hero.hero_title' },
            },
          },
        },
      ],
      $: {
        page_title: { 'data-cslp': 'landing_page.uid.en-us.page_title' },
        components__0: { $: { hero: { $: { hero_title: { 'data-cslp': 'nested' } } } } },
      },
    }

    const result = camelizeWithEditTags(entry)

    expect(result.pageTitle).toBe('Test')
    expect(result.components?.[0]?.hero?.heroTitle).toBe('Hero')
    expect(result.$?.page_title).toEqual({ 'data-cslp': 'landing_page.uid.en-us.page_title' })
    const heroEditTags = result.components?.[0]?.hero?.$ as Record<string, { 'data-cslp': string }> | undefined
    expect(heroEditTags?.hero_title).toEqual({
      'data-cslp': 'landing_page.uid.en-us.components__0.hero.hero_title',
    })
    expect(result.$?.components__0).toEqual({
      $: { hero: { $: { hero_title: { 'data-cslp': 'nested' } } } },
    })
  })
})

describe('applyPreviewTags', () => {
  it('returns the entry unchanged when preview is disabled', () => {
    const { applyPreviewTags: applyTags, addEditableTags: mockAddEditableTags } = loadApplyPreviewTags(false)
    const entry = { page_title: 'Test' }

    expect(applyTags(entry, 'landing_page', 'en-us')).toBe(entry)
    expect(mockAddEditableTags).not.toHaveBeenCalled()
  })

  it('applies editable tags when preview is enabled', () => {
    const { applyPreviewTags: applyTags, addEditableTags: mockAddEditableTags } = loadApplyPreviewTags(true)
    const entry = { page_title: 'Test' }

    expect(applyTags(entry, 'landing_page', 'en-us')).toBe(entry)
    expect(mockAddEditableTags).toHaveBeenCalledWith(entry, 'landing_page', true, 'en-us')
  })
})

describe('extractEditTags', () => {
  it('wraps edit tags when $ is present', () => {
    const editTags = {
      title: { 'data-cslp': 'landing_page.uid.en-us.title' },
    }

    expect(extractEditTags({ $: editTags })).toEqual({ editTags: { $: editTags } })
  })

  it('returns undefined when the node is undefined', () => {
    expect(extractEditTags(undefined)).toBeUndefined()
  })

  it('returns undefined when $ is missing', () => {
    expect(extractEditTags({})).toBeUndefined()
  })
})
