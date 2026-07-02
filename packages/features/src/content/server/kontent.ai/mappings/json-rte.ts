import { Elements, ILink } from '@kontent-ai/delivery-sdk'
import {
  PortableTextMarkDefinition,
  PortableTextObject,
  PortableTextSpan,
  transformToPortableText,
} from '@kontent-ai/rich-text-resolver'

import { IS_PRODUCTION } from '@repo/core/config/environment'
import {
  RichTextNode,
  RichTextTextNode,
  RichTextMark,
  ParagraphNode,
  HeadingNode,
  SpanNode,
  RichTextInlineNode,
  RichTextBlockType,
  RichTextBlockNode,
  ListItemNode,
  HorizontalRuleNode,
  AssetBlockNode,
  HyperlinkNode,
  EntryHyperlinkNode,
  UnorderedListNode,
  OrderedListNode,
  AssetHyperlinkNode,
} from '@repo/core/types/rich-text'
import camelize from '@repo/core/utils/camelize'

import { PageContentType } from '../types/content-types'

type ContentItemLink = {
  _type: string
  _ref: string
  referenceType: string
}

const RICH_TEXT_MARKS = ['bold', 'italic', 'underline', 'code', 'strikethrough'] as const

const isRichTextMark = (mark: string): mark is RichTextMark => {
  return (RICH_TEXT_MARKS as readonly string[]).includes(mark)
}

const mapRichTextMark = (mark: string): string => {
  switch (mark) {
    case 'em':
      return 'italic'
    case 'strong':
      return 'bold'
    default:
      return mark
  }
}

const getBlockType = (style?: string): RichTextBlockType => {
  switch (style) {
    case 'normal':
      return 'p'
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
      return style
    default:
      return 'p'
  }
}

const mapSpan = (
  child: PortableTextSpan,
  markDefs?: PortableTextMarkDefinition[],
  links?: ILink[],
): RichTextTextNode | SpanNode | HyperlinkNode | EntryHyperlinkNode | AssetHyperlinkNode => {
  if (child._type === 'span') {
    const applicableMarkDefs = markDefs?.filter((markDef) => child.marks?.includes(markDef._key)) ?? []
    const linkMarkDef = applicableMarkDefs.find((linkMarkDef) => linkMarkDef._type === 'link')

    if (linkMarkDef) {
      if (linkMarkDef['data-asset-id']) {
        return {
          type: 'assetHyperlink',
          href: linkMarkDef.href as string,
          assetId: linkMarkDef['data-asset-id'] as string,
          content: [
            {
              type: 'text',
              value: child.text,
              marks: (child.marks ?? []).map(mapRichTextMark).filter(isRichTextMark),
            },
          ],
        } satisfies AssetHyperlinkNode
      }

      return {
        type: 'hyperlink',
        href: linkMarkDef.href as string,
        content: [
          {
            type: 'text',
            value: child.text,
            marks: (child.marks ?? []).map(mapRichTextMark).filter(isRichTextMark),
          },
        ],
        openInNewPage: linkMarkDef.target === '_blank',
      } satisfies HyperlinkNode
    }

    const contentItemLinkDef = applicableMarkDefs.find((linkMarkDef) => linkMarkDef._type === 'contentItemLink')
    if (contentItemLinkDef) {
      const contentItemLink = contentItemLinkDef.contentItemLink as ContentItemLink
      const entryId = contentItemLink._ref
      const refId = camelize(entryId)
      const normalizedLinks = links ? Object.fromEntries(Object.entries(links)) : {}
      const contentItemLinkData = normalizedLinks[refId]

      return {
        type: 'entryHyperlink',
        href: contentItemLinkData.urlSlug,
        entryId,
        contentType: contentItemLinkData.type as PageContentType,
        content: [
          {
            type: 'text',
            value: child.text,
            marks: (child.marks ?? []).map(mapRichTextMark).filter(isRichTextMark),
          },
        ],
      } satisfies EntryHyperlinkNode
    }

    return {
      type: 'text',
      value: child.text,
      marks: (child.marks ?? []).map(mapRichTextMark).filter(isRichTextMark),
    }
  }

  return {
    type: 'span',
    content: [],
  }
}

const mapElement = (node: PortableTextObject, links: ILink[]): RichTextNode | void => {
  switch (node._type) {
    case 'block': {
      if (node.listItem) return // List items are handled in mapJsonRte

      if (node.style === 'hr') {
        return {
          type: 'hr',
          id: node._key,
        } satisfies HorizontalRuleNode
      }

      const blockType = getBlockType(node.style)
      const children: (RichTextTextNode | RichTextInlineNode)[] = ((node.children ?? []) as PortableTextSpan[]).map(
        (child) => mapSpan(child, node.markDefs, links),
      )

      switch (blockType) {
        case 'p':
          return {
            type: 'p',
            content: children,
          } satisfies ParagraphNode

        case 'h1':
        case 'h2':
        case 'h3':
        case 'h4':
        case 'h5':
        case 'h6':
          return {
            type: blockType,
            content: children,
          } satisfies HeadingNode

        default:
          return {
            type: 'p',
            content: children,
          } satisfies ParagraphNode
      }
    }

    case 'image': {
      const assetData = node.asset
      if (!assetData) return

      const embeddedAsset: AssetBlockNode = {
        type: 'embeddedAsset',
        assetId: node._key!,
        asset: {
          url: assetData.url,
          alt: assetData.alt ?? '',
          contentType: `image/${assetData.url.split('.').at(-1)}`,
          fileName: assetData._ref,
        },
      }

      return embeddedAsset
    }

    default:
      if (!IS_PRODUCTION) {
        console.warn('Unexpected RTE type', node._type)
      }
  }
}

const createNewList = (node: PortableTextObject, richTextElement: Elements.RichTextElement) => {
  const nodeListType = node.listItem === 'bullet' ? 'ul' : 'ol'

  const list: OrderedListNode | UnorderedListNode = {
    type: nodeListType,
    // Each nested object can either contain a nested list, or a list item
    content: [] as (ListItemNode | OrderedListNode | UnorderedListNode)[],
  }

  let currentContentPointer = list.content
  const nodeLevel = node.level as number

  for (let i = 1; i < nodeLevel; i++) {
    currentContentPointer.push({
      type: nodeListType,
      content: [],
    } satisfies OrderedListNode | UnorderedListNode | ListItemNode)

    currentContentPointer = currentContentPointer[0].content as (OrderedListNode | UnorderedListNode | ListItemNode)[]
  }

  currentContentPointer.push({
    type: 'li',
    content: ((node.children ?? []) as PortableTextSpan[]).map((child) =>
      mapSpan(child, node.markDefs as PortableTextMarkDefinition[], richTextElement.links),
    ),
  })

  return list
}

export function mapJsonRte(richTextElement: Elements.RichTextElement): RichTextNode {
  if (!richTextElement?.value) {
    return { type: 'p', content: [] }
  }

  const portableText = transformToPortableText(richTextElement.value)

  const content: RichTextBlockNode[] = []

  for (let i = 0; i < portableText.length; i++) {
    const node = portableText[i]

    if (!['number', 'bullet'].includes(node.listItem as string)) {
      const element = mapElement(node, richTextElement.links ?? [])
      if (element) {
        content.push(element as RichTextBlockNode)
      }
      continue
    }

    const nodeListType = node.listItem === 'bullet' ? 'ul' : 'ol'

    const lastItem = content.at(-1)

    // Last item wasn't a list, make a new one
    if (!['ul', 'ol'].includes(lastItem?.type as string)) {
      const newList = createNewList(node, richTextElement)
      content.push(newList)
      continue
    }

    // Last item WAS a list, add to it
    let currentContentPointer = content
    const nodeLevel = node.level as number

    for (let i = 0; i < nodeLevel; i++) {
      const nextContentPointer = currentContentPointer.at(-1)
      // If there's no list at the end of the next level, or we're at the last level and the list is the wrong type, create a new list at the end
      if (
        !['ol', 'ul'].includes(nextContentPointer?.type as string) ||
        (i + 1 === nodeLevel && nextContentPointer?.type !== nodeListType)
      ) {
        currentContentPointer.push({
          type: nodeListType,
          content: [],
        })
      }

      // If we're not at the last level and there is a list at the end, use it
      // If we are at the last level and there is a list at the end with the right type, use it
      currentContentPointer = (currentContentPointer.at(-1) as UnorderedListNode | OrderedListNode).content
    }

    currentContentPointer.push({
      type: 'li',
      content: ((node.children ?? []) as PortableTextSpan[]).map((child) =>
        mapSpan(child, node.markDefs as PortableTextMarkDefinition[], richTextElement.links),
      ),
    })
  }

  return {
    type: 'document',
    content,
  }
}
