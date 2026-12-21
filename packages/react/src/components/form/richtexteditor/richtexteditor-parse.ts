import type { Align, Block, BlockType, Doc, Run } from './richtexteditor-model'
import {
  BOLD,
  CODE,
  emptyBlock,
  FONT_CSS,
  FONTS,
  ITALIC,
  normalizeRuns,
  SIZE_CSS,
  SIZES,
  UNDERLINE,
  withFont,
  withSize,
} from './richtexteditor-model'
import { parseHtml } from './richtexteditor-html'
import { safeHref } from './richtexteditor-serialize'
import type { RichTextLinkPolicy } from './richtexteditor-types'

const BLOCKS: Record<string, BlockType> = {
  P: 'paragraph',
  H1: 'heading1',
  H2: 'heading2',
  H3: 'heading3',
  H4: 'heading3',
  H5: 'heading3',
  H6: 'heading3',
  BLOCKQUOTE: 'quote',
  PRE: 'code',
  TD: 'paragraph',
  TH: 'paragraph',
  DT: 'paragraph',
  DD: 'paragraph',
}

const CONTAINERS = new Set([
  'ARTICLE',
  'ASIDE',
  'BODY',
  'CENTER',
  'DIV',
  'FIELDSET',
  'FIGCAPTION',
  'FIGURE',
  'FOOTER',
  'FORM',
  'HEADER',
  'HTML',
  'MAIN',
  'NAV',
  'SECTION',
  'TABLE',
  'TBODY',
  'TFOOT',
  'THEAD',
  'TR',
  'DL',
])

const SKIPPED = new Set([
  'BUTTON',
  'HEAD',
  'IFRAME',
  'IMG',
  'INPUT',
  'LINK',
  'META',
  'NOSCRIPT',
  'O:P',
  'SCRIPT',
  'SELECT',
  'STYLE',
  'SVG',
  'TEMPLATE',
  'TEXTAREA',
  'TITLE',
  'XML',
])

const TEXT = 3
const ELEMENT = 1

/** What the parser reads of a node: the DOM of a browser satisfies it, and so does the tree of `parseHtml`. */
export interface HtmlNode {
  readonly nodeType: number
  readonly parentNode: HtmlNode | null
  readonly nextSibling: HtmlNode | null
  readonly childNodes: ArrayLike<HtmlNode>
}

export interface HtmlText extends HtmlNode {
  readonly data: string
}

export interface HtmlElement extends HtmlNode {
  readonly tagName: string
  readonly textContent: string | null
  getAttribute: (name: string) => string | null
}

const childElements = (element: HtmlElement): HtmlElement[] =>
  Array.from<HtmlNode>(element.childNodes).filter(
    (node): node is HtmlElement => node.nodeType === ELEMENT,
  )

const find = (element: HtmlElement, test: (child: HtmlElement) => boolean): HtmlElement | null => {
  for (const child of childElements(element)) {
    if (test(child)) return child
    const inside = find(child, test)
    if (inside) return inside
  }
  return null
}

const styleOf = (element: HtmlElement): string =>
  (element.getAttribute('style') ?? '').toLowerCase().replace(/\s+/g, '')

const isIgnored = (element: HtmlElement): boolean =>
  SKIPPED.has(element.tagName.toUpperCase()) || styleOf(element).includes('mso-list:ignore')

const isBlockTag = (tag: string): boolean =>
  tag in BLOCKS || CONTAINERS.has(tag) || tag === 'UL' || tag === 'OL' || tag === 'LI'

const hasBlockChild = (element: HtmlElement): boolean =>
  childElements(element).some((child) => isBlockTag(child.tagName.toUpperCase()))

const DESCENDANT_BLOCKS = new Set([
  'P',
  'DIV',
  'UL',
  'OL',
  'LI',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'BLOCKQUOTE',
  'PRE',
  'TABLE',
])

const hasBlockDescendant = (element: HtmlElement): boolean =>
  find(element, (child) => DESCENDANT_BLOCKS.has(child.tagName.toUpperCase())) !== null

export const isTrailingBreak = (br: HtmlNode, block: HtmlNode): boolean => {
  let node: HtmlNode | null = br
  while (node && node !== block) {
    if (node.nextSibling) return false
    node = node.parentNode
  }
  return true
}

const marksOf = (element: HtmlElement, marks: number): number => {
  const tag = element.tagName.toUpperCase()
  const style = styleOf(element)
  let next = marks
  if (tag === 'B' || tag === 'STRONG') next |= BOLD
  if (tag === 'I' || tag === 'EM' || tag === 'CITE' || tag === 'DFN') next |= ITALIC
  if (tag === 'U' || tag === 'INS') next |= UNDERLINE
  if (['CODE', 'KBD', 'SAMP', 'TT'].includes(tag)) next |= CODE
  if (/font-weight:(bold|bolder|[6-9]00)/.test(style)) next |= BOLD
  else if (/font-weight:(normal|lighter|[1-5]00)/.test(style)) next &= ~BOLD
  if (/font-style:italic/.test(style)) next |= ITALIC
  else if (/font-style:normal/.test(style)) next &= ~ITALIC
  if (tag !== 'A' && /text-decoration[^;]*underline/.test(style)) next |= UNDERLINE
  const family = /font-family:([^;]+)/.exec(style)?.[1]
  const font = FONTS.find((key) => FONT_CSS[key].toLowerCase() === family)
  if (font) next = withFont(next, font)
  const fontSize = /font-size:([^;]+)/.exec(style)?.[1]
  const size = SIZES.find((key) => SIZE_CSS[key] === fontSize)
  if (size) next = withSize(next, size)
  return next
}

const alignOf = (element: HtmlElement): Align | undefined => {
  const value =
    /text-align:([^;]+)/.exec(styleOf(element))?.[1] ?? element.getAttribute('align')?.toLowerCase()
  if (value === 'right' || value === 'end') return 'end'
  return value === 'center' || value === 'justify' ? value : undefined
}

interface Context {
  blocks: Block[]
  elements: HtmlElement[]
  loose: Run[]
  looseSource: HtmlElement | null
  preserve: boolean
  links: RichTextLinkPolicy | undefined
}

const collapse = (runs: Run[]): Run[] => {
  let previousSpace = true
  const out = runs.map((run) => {
    let text = ''
    for (const char of run.text) {
      if (char === ' ') {
        if (!previousSpace) text += char
        previousSpace = true
      } else {
        text += char
        previousSpace = char === '\n'
      }
    }
    return { ...run, text }
  })
  const tail = out.filter((run) => run.text).pop()
  if (tail?.text.endsWith(' ')) tail.text = tail.text.slice(0, -1)
  return out
}

const inline = (
  node: HtmlNode,
  marks: number,
  href: string | undefined,
  runs: Run[],
  block: HtmlElement,
  context: Context,
  nested: HtmlElement[],
  code: boolean,
): void => {
  if (node.nodeType === TEXT) {
    const raw = (node as HtmlText).data.replace(/[\u200B\uFEFF\r]/g, '').replace(/\u00A0/g, ' ')
    const text = context.preserve || code ? raw : raw.replace(/\s+/g, ' ')
    if (text) runs.push({ text, marks, ...(href ? { href } : {}) })
    return
  }
  if (node.nodeType !== ELEMENT) return
  const element = node as HtmlElement
  const tag = element.tagName.toUpperCase()
  if (isIgnored(element)) return
  if (tag === 'UL' || tag === 'OL') {
    nested.push(element)
    return
  }
  if (tag === 'BR') {
    if (!isTrailingBreak(element, block))
      runs.push({ text: '\n', marks, ...(href ? { href } : {}) })
    return
  }
  const nextHref =
    tag === 'A' ? (safeHref(element.getAttribute('href'), context.links) ?? href) : href
  const nextMarks = marksOf(element, marks)
  for (const child of Array.from(element.childNodes)) {
    inline(child, nextMarks, nextHref, runs, block, context, nested, code)
  }
}

const wordListType = (element: HtmlElement): BlockType | null => {
  const isWord =
    /^MsoList/i.test(element.getAttribute('class') ?? '') || styleOf(element).includes('mso-list:')
  if (!isWord) return null
  const marker =
    find(element, (child) => child.getAttribute('style')?.includes('mso-list') ?? false)
      ?.textContent ?? ''
  return /^[\s\u00A0]*([\da-z]{1,3})[.)]/i.test(marker) ? 'ordered' : 'bullet'
}

const flush = (context: Context): void => {
  if (!context.loose.length) return
  const runs = context.preserve ? context.loose : collapse(context.loose)
  context.blocks.push({ type: 'paragraph', runs: normalizeRuns(runs) })
  context.elements.push(context.looseSource as HtmlElement)
  context.loose = []
  context.looseSource = null
}

const pushBlock = (
  element: HtmlElement,
  type: BlockType,
  context: Context,
  marks: number,
  href: string | undefined,
): void => {
  const runs: Run[] = []
  const nested: HtmlElement[] = []
  const code = type === 'code'
  for (const child of Array.from(element.childNodes)) {
    inline(child, marks, href, runs, element, context, nested, code)
  }
  const finished = context.preserve || code ? runs : collapse(runs)
  const align = code ? undefined : alignOf(element)
  context.blocks.push({
    type,
    ...(align ? { align } : {}),
    runs: normalizeRuns(code ? finished.map((run) => ({ text: run.text, marks: 0 })) : finished),
  })
  context.elements.push(element)
  for (const list of nested) {
    walk(list, context, list.tagName.toUpperCase() === 'UL' ? 'bullet' : 'ordered', marks, href)
  }
}

const walkText = (
  node: HtmlNode,
  parent: HtmlNode,
  context: Context,
  marks: number,
  href: string | undefined,
): void => {
  if (node.nodeType !== TEXT || !((node as HtmlText).data.trim() || context.loose.length)) return
  context.looseSource ??= parent as HtmlElement
  inline(node, marks, href, context.loose, parent as HtmlElement, context, [], false)
}

const walkInline = (
  element: HtmlElement,
  parent: HtmlNode,
  context: Context,
  type: BlockType,
  marks: number,
  href: string | undefined,
): void => {
  if (!hasBlockDescendant(element)) {
    context.looseSource ??= parent as HtmlElement
    inline(element, marks, href, context.loose, parent as HtmlElement, context, [], false)
    return
  }
  flush(context)
  const link =
    element.tagName.toUpperCase() === 'A'
      ? (safeHref(element.getAttribute('href'), context.links) ?? href)
      : href
  walk(element, context, type, marksOf(element, marks), link)
}

const blockTypeOf = (element: HtmlElement, tag: string, type: BlockType): BlockType => {
  if (!(tag in BLOCKS)) return type === 'quote' ? 'quote' : 'paragraph'
  const own = BLOCKS[tag]
  return wordListType(element) ?? (own === 'paragraph' && type === 'quote' ? 'quote' : own)
}

const walkBlock = (
  element: HtmlElement,
  tag: string,
  context: Context,
  type: BlockType,
  marks: number,
  href: string | undefined,
): void => {
  flush(context)
  if (tag === 'UL' || tag === 'OL') {
    walk(element, context, tag === 'UL' ? 'bullet' : 'ordered', marks, href)
  } else if (tag === 'LI') {
    pushBlock(element, type === 'ordered' ? 'ordered' : 'bullet', context, marks, href)
  } else if ((tag === 'BLOCKQUOTE' || CONTAINERS.has(tag)) && hasBlockChild(element)) {
    walk(element, context, tag === 'BLOCKQUOTE' ? 'quote' : type, marks, href)
  } else {
    pushBlock(element, blockTypeOf(element, tag, type), context, marks, href)
  }
}

const walk = (
  parent: HtmlNode,
  context: Context,
  type: BlockType,
  marks = 0,
  href?: string,
): void => {
  for (const node of Array.from(parent.childNodes)) {
    if (node.nodeType !== ELEMENT) {
      walkText(node, parent, context, marks, href)
      continue
    }
    const element = node as HtmlElement
    if (isIgnored(element)) continue
    const tag = element.tagName.toUpperCase()
    if (isBlockTag(tag)) walkBlock(element, tag, context, type, marks, href)
    else walkInline(element, parent, context, type, marks, href)
  }
  flush(context)
}

export interface ParsedDom<E extends HtmlElement = HtmlElement> {
  doc: Doc
  elements: E[]
}

export const parseDom = <E extends HtmlElement>(
  root: E,
  preserve: boolean,
  links?: RichTextLinkPolicy,
): ParsedDom<E> => {
  const context: Context = {
    blocks: [],
    elements: [],
    loose: [],
    looseSource: null,
    preserve,
    links,
  }
  walk(root, context, 'paragraph')
  if (!context.blocks.length) return { doc: { blocks: [emptyBlock()] }, elements: [root] }
  return { doc: { blocks: context.blocks }, elements: context.elements as E[] }
}

/** Reads HTML with the parser of its own, which gives the same document in a browser and on a server. */
export const readHtml = (html: string, links?: RichTextLinkPolicy): Doc =>
  parseDom(parseHtml(html), false, links).doc

/** Reads HTML with the `DOMParser` where there is one, and with `readHtml` where there is not. */
export const fromHtml = (html: string, links?: RichTextLinkPolicy): Doc =>
  typeof DOMParser === 'undefined'
    ? readHtml(html, links)
    : parseDom(new DOMParser().parseFromString(html, 'text/html').body, false, links).doc

export const fromText = (text: string): Doc => {
  const lines = text.split(/\r\n|\r|\n/).filter((line) => line.trim())
  return {
    blocks: lines.length
      ? lines.map((line): Block => ({
          type: 'paragraph',
          runs: [{ text: line, marks: 0 }],
        }))
      : [emptyBlock()],
  }
}
