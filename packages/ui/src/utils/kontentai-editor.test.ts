import { kontentaiTags } from './kontentai-editor'

describe('kontentaiTags', () => {
  it('returns kontent data attributes when itemId and elementCodename are provided', () => {
    expect(kontentaiTags('item-123', 'title')).toEqual({
      'data-kontent-item-id': 'item-123',
      'data-kontent-element-codename': 'title',
    })
  })

  it('converts camelCase element codenames to snake_case', () => {
    expect(kontentaiTags('item-123', 'emailInputPlaceholder')).toEqual({
      'data-kontent-item-id': 'item-123',
      'data-kontent-element-codename': 'email_input_placeholder',
    })
    expect(kontentaiTags('item-123', 'primaryButtonText')).toEqual({
      'data-kontent-item-id': 'item-123',
      'data-kontent-element-codename': 'primary_button_text',
    })
  })

  it('returns an empty object when itemId is missing', () => {
    expect(kontentaiTags('', 'title')).toEqual({})
  })

  it('returns an empty object when elementCodename is missing', () => {
    expect(kontentaiTags('item-123', '')).toEqual({})
  })

  it('returns an empty object when both itemId and elementCodename are missing', () => {
    expect(kontentaiTags('', '')).toEqual({})
  })
})
