import type {
  DefaultNodeTypes,
  DefaultTypedEditorState,
  SerializedBlockNode,
  SerializedLinkNode,
  SerializedUploadNode,
} from '@payloadcms/richtext-lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'
import React from 'react'

import { LinkButtonBlock } from '@/blocks/LinkButton/Component'
import { Media } from '@/components/Media'
import type { LinkButtonBlock as LinkButtonBlockData, Media as MediaDoc } from '@/payload-types'
import { toHref } from '@/utilities/paths'
import { cn } from '@/utilities/ui'

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const value = linkNode.fields.doc?.value
  if (value && typeof value === 'object' && 'path' in value) {
    return toHref(value.path as string)
  }
  return '/'
}

/** Blocks that editors can place between paragraphs (see `articleLexical`). */
type InlineBlockNode = SerializedBlockNode<LinkButtonBlockData>

const jsxConverters: JSXConvertersFunction<DefaultNodeTypes | InlineBlockNode> = ({
  defaultConverters,
}) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  blocks: {
    linkButton: ({ node }: { node: InlineBlockNode }) => <LinkButtonBlock {...node.fields} />,
  },
  upload: ({ node }: { node: SerializedUploadNode }) => {
    const media = node.value as MediaDoc | number
    if (!media || typeof media !== 'object') return null
    return (
      <figure className="my-8">
        <Media
          resource={media}
          imgClassName="m-0 h-auto w-full"
          size="(min-width: 960px) 800px, 100vw"
        />
        {media.caption ? (
          <figcaption className="text-sm text-muted-foreground mt-2">{media.caption}</figcaption>
        ) : null}
      </figure>
    )
  },
})

type Props = {
  data: DefaultTypedEditorState | null | undefined
  /** Applies the typography styles (default true). */
  enableProse?: boolean
  className?: string
}

export default function RichText({ data, className, enableProse = true }: Props) {
  if (!data?.root?.children?.length) return null

  return (
    <ConvertRichText
      converters={jsxConverters}
      data={data}
      className={cn(
        'payload-richtext',
        enableProse && 'prose max-w-none text-base prose-headings:font-bold',
        className,
      )}
    />
  )
}

export { RichText }

/** True if a rich text value contains any text. */
export const hasRichText = (data: DefaultTypedEditorState | null | undefined): boolean =>
  Boolean(data?.root?.children?.some((child) => JSON.stringify(child).includes('"text":"')))

type TextNode = { type?: string; text?: string; format?: number; children?: TextNode[] }

/**
 * Renders a headline editor value: every paragraph becomes one line, bold and
 * italic are kept. Used for the page title in the hero block.
 */
export const HeadlineText: React.FC<{
  data: DefaultTypedEditorState | null | undefined
  lineClassName?: string
}> = ({ data, lineClassName }) => {
  const paragraphs = (data?.root?.children ?? []) as TextNode[]

  const renderInline = (nodes: TextNode[] = []): React.ReactNode[] =>
    nodes.map((node, index): React.ReactNode => {
      if (node.type === 'linebreak') return <br key={index} />
      if (typeof node.text !== 'string') return renderInline(node.children)

      const isBold = Boolean((node.format ?? 0) & 1)
      const isItalic = Boolean((node.format ?? 0) & 2)
      let content: React.ReactNode = node.text
      if (isItalic) content = <em className="font-medium italic">{content}</em>
      if (isBold) content = <strong>{content}</strong>
      return <React.Fragment key={index}>{content}</React.Fragment>
    })

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <React.Fragment key={index}>
          {index > 0 ? <br /> : null}
          <span className={lineClassName}>{renderInline(paragraph.children)}</span>
        </React.Fragment>
      ))}
    </>
  )
}

/** Plain text of a headline editor value, e.g. for meta titles. */
export const headlineToPlainText = (data: DefaultTypedEditorState | null | undefined): string => {
  const collect = (nodes: TextNode[] = []): string =>
    nodes
      .map((node) => (typeof node.text === 'string' ? node.text : collect(node.children)))
      .join('')

  return ((data?.root?.children ?? []) as TextNode[])
    .map((paragraph) => collect(paragraph.children))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}
