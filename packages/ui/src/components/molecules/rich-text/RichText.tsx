import clsx from 'clsx'

import { IS_PRODUCTION } from '@repo/core/config/environment'
import { RichTextLinkNode } from '@repo/core/types'
import { RichTextAlignment, RichTextMark, RichTextNode } from '@repo/core/types/rich-text'

import Divider from '@repo/ui/components/atoms/divider/Divider'
import Link from '@repo/ui/components/atoms/link/Link'
import Body, { BodySize } from '@repo/ui/components/atoms/typography/Body'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import SingleImage from '@repo/ui/components/molecules/single-image/SingleImage'

export enum RichTextSize {
  xs = 'xs',
  sm = 'sm',
  md = 'md',
  lg = 'lg',
  xl = 'xl',
}

type MarkMappings = Record<RichTextMark, (content: JSX.Element, size: RichTextSize) => JSX.Element>

const markMappings: MarkMappings = {
  bold: (content) => <strong className={`font-bold `}>{content}</strong>,
  italic: (content) => <em className={`italic `}>{content}</em>,
  underline: (content) => <u className={`underline `}>{content}</u>,
  strikethrough: (content) => <del className={`line-through `}>{content}</del>,
  code: (content) => <code className={`font-mono `}>{content}</code>,
}

type NodeMappings = {
  [N in RichTextNode as N['type']]: (
    node: N,
    depth: number,
    size: RichTextSize,
    isFirstComponent?: boolean,
  ) => JSX.Element
}

// Note: some of the implementations have been stubbed out with `renderUnsupported`
const nodeMappings: NodeMappings = {
  document: ({ content }, depth, size, isFirstComponent) => (
    <section>{renderContent(content, depth, size, isFirstComponent)}</section>
  ),

  text: ({ value, marks }, _depth, size) =>
    marks.reduce((content, mark) => markMappings[mark](content, size), <>{value}</>),

  p: ({ id, content, align }, depth, size) => (
    <Body size={mapBodySize(size)} id={id} className={clsx(depth <= 1 && 'richtext', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </Body>
  ),

  h1: ({ id, content, align }, depth, size, isFirstComponent) => (
    <Heading
      id={id}
      size="6xl"
      as="h1"
      isFirstComponent={isFirstComponent}
      className={clsx('text-grey-200', alignClassName(align))}
    >
      {renderContent(content, depth, size)}
    </Heading>
  ),

  h2: ({ id, content, align }, depth, size, isFirstComponent) => (
    <Heading
      id={id}
      size="6xl"
      as="h2"
      isFirstComponent={isFirstComponent}
      className={clsx('text-grey-200', alignClassName(align))}
    >
      {renderContent(content, depth, size)}
    </Heading>
  ),

  h3: ({ id, content, align }, depth, size, isFirstComponent) => (
    <Heading
      id={id}
      size="5xl"
      as="h3"
      isFirstComponent={isFirstComponent}
      className={clsx('text-grey-200', alignClassName(align))}
    >
      {renderContent(content, depth, size)}
    </Heading>
  ),

  h4: ({ id, content, align }, depth, size) => (
    <Heading id={id} size="4xl" as="h4" className={clsx('text-grey-200', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </Heading>
  ),

  h5: ({ id, content, align }, depth, size) => (
    <Heading id={id} size="3xl" as="h5" className={clsx('text-grey-200', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </Heading>
  ),

  h6: ({ id, content, align }, depth, size) => (
    <Heading id={id} size="2xl" as="h6" className={clsx('text-grey-200', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </Heading>
  ),

  blockquote: ({ id, content, align }, depth, size) => (
    <blockquote id={id} className={clsx('mb-4 border-l-4 pl-3', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </blockquote>
  ),

  code: ({ id, content }, depth, size) => (
    <pre id={id} className="mb-4">
      <code>{renderContent(content, depth, size)}</code>
    </pre>
  ),

  hr: ({ id }) => <Divider id={id} className="mb-4" />,

  ul: ({ id, content, align }, depth, size) => (
    <ul id={id} className={clsx('[&_ul]:list-circle mb-4 ml-8 list-outside list-disc', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </ul>
  ),
  ol: ({ id, content, align }, depth, size) => (
    <ol id={id} className={clsx('[&_ol]:list-lower-alpha mb-4 ml-8 list-outside list-decimal', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </ol>
  ),
  li: ({ id, content, align }, depth, size) => (
    <li id={id} className={clsx('mb-2.5', alignClassName(align))}>
      {renderContent(content, depth, size)}
    </li>
  ),

  table: ({ id, content, align }, depth, size) => (
    <div className="overflow-x-auto carousel-max-w lg:overflow-x-clip">
      <table id={id} className={clsx('mb-4 w-full', alignClassName(align))}>
        {renderContent(content, depth, size)}
      </table>
    </div>
  ),
  thead: ({ id, content, align }, depth, size) => (
    <thead id={id} className={alignClassName(align)}>
      {renderContent(content, depth, size)}
    </thead>
  ),
  tbody: ({ id, content, align }, depth, size) => (
    <tbody id={id} className={alignClassName(align)}>
      {renderContent(content, depth, size)}
    </tbody>
  ),
  tr: ({ id, content, align }, depth, size) => (
    <tr
      id={id}
      className={clsx('border-grey-200 hover:bg-grey-50 border-b last-of-type:border-0', alignClassName(align))}
    >
      {renderContent(content, depth, size)}
    </tr>
  ),
  th: ({ id, content, align, colspan, rowspan }, depth, size) => (
    <th
      id={id}
      className={clsx('bg-grey-50 px-4 py-3 text-sm font-medium uppercase', alignClassName(align) ?? 'text-left')}
      colSpan={colspan}
      rowSpan={rowspan}
    >
      {renderContent(content, depth, size)}
    </th>
  ),
  td: ({ id, content, align, colspan, rowspan }, depth, size) => (
    <td id={id} className={clsx('px-4 py-3', alignClassName(align))} colSpan={colspan} rowSpan={rowspan}>
      {renderContent(content, depth, size)}
    </td>
  ),

  span: ({ id, content }, depth, size) => (
    <span id={id} className="mb-4">
      {renderContent(content, depth, size)}
    </span>
  ),

  hyperlink: renderLink,
  assetHyperlink: renderLink,
  entryHyperlink: renderLink,

  // Unsupported node types
  // TODO: implement these
  embeddedAsset: ({ id, asset, caption, href }) => {
    if (asset.contentType?.startsWith('image/')) {
      const image = <SingleImage id={id} aspectRatio="16:9" image={asset} withCaption={!!caption} caption={caption} />
      return href ? (
        <Link intent="image" href={href}>
          {image}
        </Link>
      ) : (
        image
      )
    }
    // TODO: implement support for documents?
    return <></>
  },
  embeddedEntry: renderUnsupported,
  inlineEmbeddedAsset: renderUnsupported,
  inlineEmbeddedEntry: renderUnsupported,
}

function renderContent(content: RichTextNode[], depth: number, size: RichTextSize, isFirstComponent?: boolean) {
  return (
    <>
      {content.map((child, index) => (
        <RichText
          key={index}
          node={child}
          depth={depth + 1}
          isFirstComponent={isFirstComponent && index === 0}
          size={size}
        />
      ))}
    </>
  )
}

function renderLink({ id, content, href, openInNewPage }: RichTextLinkNode, depth: number, size: RichTextSize) {
  return (
    <Link id={id} href={href} openInNewPage={openInNewPage}>
      {renderContent(content, depth, size)}
    </Link>
  )
}

function renderUnsupported({ type }: RichTextNode) {
  if (!IS_PRODUCTION) {
    console.warn('Unsupported node type:', type)
  }
  return <></>
}

function alignClassName(align: RichTextAlignment | undefined) {
  return align ? `text-${align}` : undefined
}

function mapBodySize(size: RichTextSize | undefined): BodySize {
  let bodySize: BodySize
  switch (size) {
    case RichTextSize.xl:
    case RichTextSize.lg:
      bodySize = 'lg-responsive'
      break
    case RichTextSize.md:
      bodySize = 'md'
      break
    case RichTextSize.sm:
      bodySize = 'sm'
      break
    case RichTextSize.xs:
      bodySize = 'caption'
      break
    default:
      bodySize = 'lg-responsive'
      break
  }

  return bodySize
}

interface RichTextProps {
  node: RichTextNode
  depth?: number
  isFirstComponent?: boolean
  size?: RichTextSize
}

export default function RichText({
  node,
  depth = 0,
  size = RichTextSize.lg,
  isFirstComponent,
}: RichTextProps): JSX.Element {
  // Note: the cast as `never` here feels wrong,
  // but it's the only way to make TypeScript happy.
  // The mapped type `NodeMappings` infers the node's type in the function
  // based on node.type,  but it doesn't seem to work at the calling end.
  // I don't have time to dig any further into it, and this works.
  return nodeMappings[node.type]?.(node as never, depth, size, isFirstComponent)
}
