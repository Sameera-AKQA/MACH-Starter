import { Asset, Entry } from 'contentful'

import { IS_PRODUCTION } from '@repo/core/config/environment'
import {
  AssetHyperlinkNode,
  CodeNode,
  EntryHyperlinkNode,
  HorizontalRuleNode,
  HyperlinkNode,
  RICH_TEXT_MARKS,
  RichTextBlockNode,
  RichTextBlockType,
  RichTextDocumentNode,
  RichTextInlineType,
  RichTextMark,
  RichTextNode,
  RichTextNodeType,
  RichTextTableCellNode,
  RichTextTextNode,
} from '@repo/core/types/rich-text'
import { formatExternalUrl } from '@repo/core/utils/url'

import { EntryFields } from '../types/built-in'
import {
  JsonRteFields,
  JsonRteMark,
  JsonRteText,
  NodeType,
  RichTextEntryFields,
  contentTypeMappings,
} from '../types/content-types'
import { normalizeEntry } from '../utils'

const nodeTypeToRichTextTypeMap: { [key in NodeType]: RichTextInlineType | RichTextBlockType | RichTextNodeType } = {
  [NodeType.document]: 'document',
  [NodeType.heading1]: 'h1',
  [NodeType.heading2]: 'h2',
  [NodeType.heading3]: 'h3',
  [NodeType.heading4]: 'h4',
  [NodeType.heading5]: 'h5',
  [NodeType.heading6]: 'h6',
  [NodeType.paragraph]: 'p',
  [NodeType.unorderedList]: 'ul',
  [NodeType.orderedList]: 'ol',
  [NodeType.hyperlink]: 'hyperlink',
  [NodeType.listItem]: 'li',
  [NodeType.text]: 'text',
  [NodeType.tableRow]: 'tr',
  [NodeType.table]: 'table',
  [NodeType.tableCell]: 'td',
  [NodeType.tableHeaderCell]: 'th',
  [NodeType.blockquote]: 'blockquote',
  [NodeType.code]: 'code',
  [NodeType.hr]: 'hr',
  [NodeType.assetHyperlink]: 'assetHyperlink',
  [NodeType.entryHyperlink]: 'entryHyperlink',
}

export function mapJsonRte(jsonRte: JsonRteFields | JsonRteText): RichTextNode {
  const jsonFields = jsonRte as JsonRteFields
  const jsonText = jsonRte as JsonRteText
  const { nodeType, data, content } = jsonFields
  const { marks, value } = jsonText
  const type = nodeTypeToRichTextTypeMap[nodeType]

  switch (nodeType) {
    case NodeType.text:
      return {
        type,
        value,
        marks: getMarks(marks),
      } as RichTextTextNode

    case NodeType.document:
      return {
        type,
        content: content.map(mapJsonRte),
      } as RichTextDocumentNode

    // todo: tables are not used for now but in the future the mapping should be changed to wrap rows in table head and body
    case NodeType.paragraph:
    case NodeType.heading1:
    case NodeType.heading2:
    case NodeType.heading3:
    case NodeType.heading4:
    case NodeType.heading5:
    case NodeType.heading6:
    case NodeType.unorderedList:
    case NodeType.orderedList:
    case NodeType.listItem:
    case NodeType.blockquote:
    case NodeType.table:
    case NodeType.tableRow:
      return {
        type,
        content: content.map(mapJsonRte),
      } as RichTextBlockNode

    case NodeType.tableCell:
    case NodeType.tableHeaderCell:
      return {
        type,
        content: content.map(mapJsonRte),
      } as RichTextTableCellNode

    case NodeType.code:
      return {
        type,
        content: content.map(mapJsonRte),
      } as CodeNode

    case NodeType.hr:
      return {
        type,
      } as HorizontalRuleNode

    case NodeType.hyperlink:
      return {
        type,
        href: data.uri,
        content: content.map(mapJsonRte),
      } as HyperlinkNode

    case NodeType.assetHyperlink: {
      const { fields, sys } = data.target as Asset
      return {
        type,
        href: formatExternalUrl(fields.file.url),
        assetId: sys.id,
        content: content.map(mapJsonRte),
      } as AssetHyperlinkNode
    }

    case NodeType.entryHyperlink: {
      const entry = normalizeEntry(data.target as Entry<EntryFields<RichTextEntryFields>>)
      return {
        type,
        entryId: entry?.sys.id ?? '',
        href: entry?.url ?? '',
        contentType: entry?.contentType ? contentTypeMappings[entry.contentType] ?? entry.contentType : '',
        content: content.map(mapJsonRte),
      } as EntryHyperlinkNode
    }
    default:
      if (!IS_PRODUCTION) {
        console.warn('Unexpected RTE type', nodeType)
      }
  }
  return { type: nodeType, content: content.map(mapJsonRte) } as RichTextNode
}

function getMarks(marks: JsonRteMark[]): RichTextMark[] {
  return marks.map(({ type }) => type).filter((mark) => RICH_TEXT_MARKS.includes(mark))
}
