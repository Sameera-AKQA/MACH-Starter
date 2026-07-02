import type { ContentstackEditTags } from '@repo/core/types/preview'

import { contentstackTags } from './contentstack-editor'

describe('contentstackTags', () => {
  const editTags: ContentstackEditTags = {
    $: {
      title: { 'data-cslp': 'landing_page.uid.en-us.title' },
      video: { 'data-cslp': 'landing_page.uid.en-us.components__0.hero.video' },
    },
  }

  it('returns the edit tag for a matching field', () => {
    expect(contentstackTags(editTags, 'title')).toEqual({
      'data-cslp': 'landing_page.uid.en-us.title',
    })
  })

  it('returns the edit tag for another matching field', () => {
    expect(contentstackTags(editTags, 'video')).toEqual({
      'data-cslp': 'landing_page.uid.en-us.components__0.hero.video',
    })
  })

  it('returns undefined when the field is not found', () => {
    expect(contentstackTags(editTags, 'nonExistentField')).toBeUndefined()
  })

  it('returns undefined when editTags is undefined', () => {
    expect(contentstackTags(undefined, 'title')).toBeUndefined()
  })

  it('returns undefined when editTags has no $ map', () => {
    expect(contentstackTags({}, 'title')).toBeUndefined()
  })

  it('returns undefined when the field value is not a valid contentstack edit tag', () => {
    const invalidEditTags = {
      $: {
        invalid: { notCslp: 'ignored' },
        nested: { $: { child: { 'data-cslp': 'nested' } } },
      },
    } as ContentstackEditTags

    expect(contentstackTags(invalidEditTags, 'invalid')).toBeUndefined()
    expect(contentstackTags(invalidEditTags, 'nested')).toBeUndefined()
  })
})
