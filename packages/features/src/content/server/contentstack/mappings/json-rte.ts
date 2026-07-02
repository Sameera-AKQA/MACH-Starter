import { IS_PRODUCTION } from '@repo/core/config/environment'
import {
  AssetBlockNode,
  AssetHyperlinkNode,
  CodeNode,
  EntryHyperlinkNode,
  HorizontalRuleNode,
  HyperlinkNode,
  RICH_TEXT_MARKS,
  RichTextBlockNode,
  RichTextDocumentNode,
  RichTextNode,
  RichTextTableCellNode,
  RichTextTextNode,
  SpanNode,
} from '@repo/core/types/rich-text'
import { Camelize } from '@repo/core/utils/camelize'

import { JsonRteFields, JsonRteText } from '../types/built-in'
import { contentTypeMappings } from '../types/content-types'

export function mapJsonRte(jsonRte: Camelize<JsonRteFields> | Camelize<JsonRteText>): RichTextNode {
  if ('text' in jsonRte) {
    return {
      type: 'text',
      value: jsonRte.text,
      marks: Object.values(RICH_TEXT_MARKS).filter((mark) => mark in jsonRte),
    } as RichTextTextNode
  }

  const {
    type,
    attrs,
    attrs: { id },
    children,
  } = jsonRte

  switch (type) {
    case 'doc':
      return {
        type: 'document',
        content: children.map(mapJsonRte),
      } as RichTextDocumentNode

    case 'paragraph':
      return {
        type: 'p',
        id,
        align: attrs?.style?.textAlign,
        content: children.map(mapJsonRte),
      } as RichTextBlockNode
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
    case 'ul':
    case 'ol':
    case 'li':
    case 'blockquote':
    case 'table':
    case 'thead':
    case 'tbody':
    case 'tr':
      return {
        type,
        id,
        align: attrs?.style?.textAlign,
        content: children.map(mapJsonRte),
      } as RichTextBlockNode

    case 'th':
    case 'td':
      return {
        type,
        id,
        align: attrs?.style?.textAlign,
        content: children.map(mapJsonRte),
      } as RichTextTableCellNode

    case 'code':
      return {
        type: 'code',
        id,
        language: attrs.language,
        content: children.map(mapJsonRte),
      } as CodeNode

    case 'hr':
      return {
        type: 'hr',
        id,
      } as HorizontalRuleNode

    case 'span':
      return {
        type: 'span',
        id,
        content: children.map(mapJsonRte),
      } as SpanNode

    case 'a':
      return {
        type: 'hyperlink',
        id,
        href: attrs.url,
        content: children.map((child) => {
          if ('text' in child) {
            delete child.underline
          }
          return mapJsonRte(child)
        }),
      } as HyperlinkNode

    case 'reference':
      switch (attrs.displayType) {
        case 'link':
          if (attrs.type === 'entry') {
            const contentTypeUid = attrs.contentTypeUid ?? ''
            return {
              type: 'entryHyperlink',
              id,
              href: attrs.href,
              entryId: attrs.entryUid,
              contentType: contentTypeMappings[contentTypeUid] ?? contentTypeUid,
              content: children.map(mapJsonRte),
            } as EntryHyperlinkNode
          }

          if (attrs.type === 'asset') {
            return {
              type: 'assetHyperlink',
              id,
              href: attrs.href,
              assetId: attrs.assetUid,
              content: children.map(mapJsonRte),
            } as AssetHyperlinkNode
          }
          break
        case 'display':
          if (attrs.type === 'asset' && attrs.assetType?.startsWith('image/')) {
            // We're only handling image embeds for now and
            // we're treating inline images as block
            return {
              type: 'embeddedAsset',
              id,
              assetId: attrs.assetUid,
              asset: {
                contentType: attrs.assetType,
                alt: attrs.assetAlt,
                url: attrs.assetLink,
                fileName: attrs.assetName,
              },
              href: attrs.link,
              caption: attrs.assetCaption,
            } as AssetBlockNode
          }
          break
        case 'download':
          if (attrs.type === 'asset') {
            // Not too sure what to do with this. Maybe render as a link?
            return {
              type: 'embeddedAsset',
              id,
              assetId: attrs.assetUid,
              asset: {
                contentType: attrs.assetType,
                alt: attrs.assetAlt,
                fileName: attrs.assetName,
                url: attrs.assetLink,
              },
              caption: attrs.assetCaption,
              href: attrs.link, // Weird that this is included
            } as AssetBlockNode
          }
          break
        case 'block':
          // We don't support block embeds yet, as we don't have a use case for them
          // TODO?
          break
        case 'inline':
          // We don't support block embeds yet, as we don't have a use case for them
          // TODO?
          break
        default:
          if (!IS_PRODUCTION) {
            console.warn('Unsupported reference:', attrs.type, attrs.displayType)
          }
      }
      break
    default:
      if (!IS_PRODUCTION) {
        console.warn('Unexpected RTE type', type)
      }
  }
  return { type, content: children.map(mapJsonRte) } as RichTextNode
}
