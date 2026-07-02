/**
 * Storybook stories excluded from Chromatic visual regression (storybook.feature).
 *
 * Used by scripts/generate-storybook-feature.mjs. When a story is unstable or
 * non-deterministic, add it here with a short reason instead of editing the generator.
 *
 * @see https://www.chromatic.com/docs/ignoring-elements
 */

/** @typedef {{ id: string, component: string, reason: string }} ChromaticIgnoredStory */

/** @type {ReadonlyArray<ChromaticIgnoredStory>} */
export const chromaticIgnoredStories = [
  {
    id: 'molecules-headermenuoverlay--default',
    component: 'molecules/HeaderMenuOverlay / Default',
    reason: 'Overlay is hidden until opened; iframe snapshot never shows the intended UI without interaction.',
  },
  {
    id: 'atoms-image--default',
    component: 'atoms/Image / Default',
    reason: 'Uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'atoms-media-video--thumbnail',
    component: 'atoms/media/Video / Thumbnail',
    reason: 'Thumbnail uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'atoms-media-video--thumbnail-dark',
    component: 'atoms/media/Video / Thumbnail Dark',
    reason: 'Thumbnail uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'molecules-richtext--kitchen-sink',
    component: 'molecules/RichText / Kitchen Sink',
    reason: 'Embedded images use picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'molecules-singleimage--default',
    component: 'molecules/SingleImage / Default',
    reason: 'Uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'molecules-singleimage--original-portrait-image',
    component: 'molecules/SingleImage / Original Portrait Image',
    reason: 'Uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'molecules-singlevideo--default',
    component: 'molecules/SingleVideo / Default',
    reason: 'Poster/thumbnail uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'molecules-singlevideo--looping-autoplay',
    component: 'molecules/SingleVideo / Looping Autoplay',
    reason: 'Same picsum.photos thumbnail as Default — excluded preemptively to avoid unstable snapshots.',
  },
  {
    id: 'organisms-richtextsection--default',
    component: 'organisms/RichTextSection / Default',
    reason: 'Side image uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'organisms-richtextsection--left-image',
    component: 'organisms/RichTextSection / Left Image',
    reason: 'Side image uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'organisms-richtextsection--portrait-image',
    component: 'organisms/RichTextSection / Portrait Image',
    reason: 'Side image uses picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
  {
    id: 'organisms-videocarousel--default',
    component: 'organisms/VideoCarousel / Default',
    reason: 'Slide thumbnails use picsum.photos without a fixed /id/ — image changes on every load (Chromatic Build 5: unstable).',
  },
]

/** @type {ReadonlySet<string>} */
export const chromaticIgnoredStoryIds = new Set(chromaticIgnoredStories.map((story) => story.id))

/**
 * @param {string} storyId
 * @returns {ChromaticIgnoredStory | undefined}
 */
export function getChromaticIgnoredStory(storyId) {
  return chromaticIgnoredStories.find((story) => story.id === storyId)
}
