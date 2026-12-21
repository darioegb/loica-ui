import type { CSSProperties, ReactElement, ReactNode } from 'react'
import { createElement, Fragment } from 'react'
import {
  BOLD,
  blockLength,
  blockText,
  CODE,
  FONT_CSS,
  fontOf,
  ITALIC,
  SIZE_CSS,
  sizeOf,
  UNDERLINE,
} from '../../form/richtexteditor/richtexteditor-model'
import type { Block, Doc, Run } from '../../form/richtexteditor/richtexteditor-model'
import { linkProps, safeHref } from '../../form/richtexteditor/richtexteditor-serialize'
import type { RichTextLinkPolicy } from '../../form/richtexteditor/richtexteditor-types'

const lines = (text: string): ReactNode =>
  createElement(
    Fragment,
    null,
    ...text.split('\n').flatMap((line, i) => (i ? [createElement('br'), line] : [line])),
  )

const renderRun = (run: Run, index: number, policy: RichTextLinkPolicy | undefined): ReactNode => {
  let node: ReactNode = lines(run.text)
  if (run.marks & CODE) node = <code>{node}</code>
  if (run.marks & UNDERLINE) node = <u>{node}</u>
  if (run.marks & ITALIC) node = <em>{node}</em>
  if (run.marks & BOLD) node = <strong>{node}</strong>
  const font = fontOf(run.marks)
  const size = sizeOf(run.marks)
  if (font || size) {
    const style: CSSProperties = {
      ...(font ? { fontFamily: FONT_CSS[font] } : {}),
      ...(size ? { fontSize: SIZE_CSS[size] } : {}),
    }
    node = <span style={style}>{node}</span>
  }
  const href = safeHref(run.href, policy)
  if (href) {
    node = (
      <a href={href} {...linkProps(policy)}>
        {node}
      </a>
    )
  }
  return <Fragment key={index}>{node}</Fragment>
}

const renderInline = (block: Block, policy: RichTextLinkPolicy | undefined): ReactNode => {
  if (block.type === 'code') return <code>{blockText(block)}</code>
  const runs = block.runs.map((run, i) => renderRun(run, i, policy))
  return blockLength(block) === 0 || blockText(block).endsWith('\n')
    ? [...runs, <br key="end" />]
    : runs
}

const TAGS = {
  paragraph: 'p',
  heading1: 'h1',
  heading2: 'h2',
  heading3: 'h3',
  quote: 'blockquote',
  code: 'pre',
  bullet: 'li',
  ordered: 'li',
} as const

const renderBlock = (
  block: Block,
  key: string | number,
  policy: RichTextLinkPolicy | undefined,
): ReactElement => {
  const Tag = TAGS[block.type]
  return (
    <Tag key={key} style={block.align ? { textAlign: block.align } : undefined}>
      {renderInline(block, policy)}
    </Tag>
  )
}

/** Draws the document as React elements, with the same markup `toHtml` writes and no HTML inserted as a string. */
export const renderDoc = (doc: Doc, policy: RichTextLinkPolicy | undefined): ReactNode[] => {
  const out: ReactNode[] = []
  let items: ReactElement[] = []
  let list: 'bullet' | 'ordered' | null = null
  const close = (key: number): void => {
    if (!list) return
    out.push(
      list === 'bullet' ? <ul key={`l${key}`}>{items}</ul> : <ol key={`l${key}`}>{items}</ol>,
    )
    items = []
    list = null
  }
  doc.blocks.forEach((block, i) => {
    if (block.type === 'bullet' || block.type === 'ordered') {
      if (list !== block.type) {
        close(i)
        list = block.type
      }
      items.push(renderBlock(block, i, policy))
      return
    }
    close(i)
    out.push(renderBlock(block, i, policy))
  })
  close(doc.blocks.length)
  return out
}
