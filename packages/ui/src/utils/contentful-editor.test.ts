import { contentfulTags } from './contentful-editor'

describe('contentfulTags', () => {
  it('returns contentful data attributes when entryId and fieldId are provided', () => {
    expect(contentfulTags('entry-123', 'title')).toEqual({
      'data-contentful-entry-id': 'entry-123',
      'data-contentful-field-id': 'title',
    })
  })

  it('returns an empty object when entryId is missing', () => {
    expect(contentfulTags('', 'title')).toEqual({})
  })

  it('returns an empty object when fieldId is missing', () => {
    expect(contentfulTags('entry-123', '')).toEqual({})
  })

  it('returns an empty object when both entryId and fieldId are missing', () => {
    expect(contentfulTags('', '')).toEqual({})
  })
})
