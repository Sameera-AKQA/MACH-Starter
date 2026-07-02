import { INDEX_PREFIX } from '@repo/core/config/environment'
import { PageComponent, PageComponentType, RichTextNode } from '@repo/core/types'
import { isTruthy } from '@repo/core/utils/guards'

export function getIndexName(locale: string): string {
  return `${INDEX_PREFIX}_${locale}`
}

export function extractTextFromComponents(components: PageComponent[]): string {
  return components
    .map((component) => {
      if (PageComponentType.hero in component) {
        const { title, body } = component[PageComponentType.hero]
        return [title, body]
      }
      if (PageComponentType.features in component) {
        const { title, items } = component[PageComponentType.features]
        return [title].concat(items.flatMap(({ title, body }) => [title, body]))
      }
      if (PageComponentType.assetLibrary in component) {
        const { heading, body } = component[PageComponentType.assetLibrary]
        return [heading, body]
      }
      if (PageComponentType.teamProfiles in component) {
        const { title, body, profiles } = component[PageComponentType.teamProfiles]
        return [title, body].concat(profiles.flatMap(({ name, designation = '', bio }) => [name, designation, bio]))
      }
      if (PageComponentType.accordion in component) {
        const { title, items } = component[PageComponentType.accordion]
        return [title ?? '', ...items.flatMap(({ heading, body }) => [heading, ...extractTextFromRichText(body)])]
      }
      if (PageComponentType.interactiveMap in component) {
        const { title } = component[PageComponentType.interactiveMap]
        return [title]
      }
      if (PageComponentType.richTextSection in component) {
        const { node } = component[PageComponentType.richTextSection]
        return extractTextFromRichText(node)
      }
      return []
    })
    .flat()
    .filter(isTruthy)
    .join('\n')
}

function extractTextFromRichText(node: RichTextNode): string[] {
  if (node.type === 'text') {
    return [node.value]
  }
  if ('content' in node) {
    return node.content.flatMap(extractTextFromRichText)
  }
  return []
}
