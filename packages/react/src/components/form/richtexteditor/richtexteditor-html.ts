import type { HtmlElement, HtmlNode, HtmlText } from './richtexteditor-parse'

const ELEMENT = 1
const TEXT = 3
const MAX_DEPTH = 128

const LATIN1 =
  'nbsp iexcl cent pound curren yen brvbar sect uml copy ordf laquo not shy reg macr deg plusmn sup2 sup3 acute micro para middot cedil sup1 ordm raquo frac14 frac12 frac34 iquest Agrave Aacute Acirc Atilde Auml Aring AElig Ccedil Egrave Eacute Ecirc Euml Igrave Iacute Icirc Iuml ETH Ntilde Ograve Oacute Ocirc Otilde Ouml times Oslash Ugrave Uacute Ucirc Uuml Yacute THORN szlig agrave aacute acirc atilde auml aring aelig ccedil egrave eacute ecirc euml igrave iacute icirc iuml eth ntilde ograve oacute ocirc otilde ouml divide oslash ugrave uacute ucirc uuml yacute thorn yuml'.split(
    ' ',
  )

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  OElig: '\u0152',
  oelig: '\u0153',
  Scaron: '\u0160',
  scaron: '\u0161',
  Yuml: '\u0178',
  fnof: '\u0192',
  circ: '\u02C6',
  tilde: '\u02DC',
  ensp: '\u2002',
  emsp: '\u2003',
  thinsp: '\u2009',
  zwnj: '\u200C',
  zwj: '\u200D',
  lrm: '\u200E',
  rlm: '\u200F',
  ndash: '\u2013',
  mdash: '\u2014',
  lsquo: '\u2018',
  rsquo: '\u2019',
  sbquo: '\u201A',
  ldquo: '\u201C',
  rdquo: '\u201D',
  bdquo: '\u201E',
  dagger: '\u2020',
  Dagger: '\u2021',
  bull: '\u2022',
  hellip: '\u2026',
  permil: '\u2030',
  prime: '\u2032',
  Prime: '\u2033',
  lsaquo: '\u2039',
  rsaquo: '\u203A',
  euro: '\u20AC',
  trade: '\u2122',
  larr: '\u2190',
  uarr: '\u2191',
  rarr: '\u2192',
  darr: '\u2193',
  harr: '\u2194',
  minus: '\u2212',
  ne: '\u2260',
  le: '\u2264',
  ge: '\u2265',
  infin: '\u221E',
  asymp: '\u2248',
  check: '\u2713',
  hearts: '\u2665',
}

LATIN1.forEach((name, i) => {
  ENTITIES[name] = String.fromCharCode(160 + i)
})

const WINDOWS_1252: Record<number, number> = {
  0x80: 0x20ac,
  0x82: 0x201a,
  0x83: 0x0192,
  0x84: 0x201e,
  0x85: 0x2026,
  0x86: 0x2020,
  0x87: 0x2021,
  0x88: 0x02c6,
  0x89: 0x2030,
  0x8a: 0x0160,
  0x8b: 0x2039,
  0x8c: 0x0152,
  0x8e: 0x017d,
  0x91: 0x2018,
  0x92: 0x2019,
  0x93: 0x201c,
  0x94: 0x201d,
  0x95: 0x2022,
  0x96: 0x2013,
  0x97: 0x2014,
  0x98: 0x02dc,
  0x99: 0x2122,
  0x9a: 0x0161,
  0x9b: 0x203a,
  0x9c: 0x0153,
  0x9e: 0x017e,
  0x9f: 0x0178,
}

const codePoint = (value: number): string => {
  const code = WINDOWS_1252[value] ?? value
  return code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)
    ? '\uFFFD'
    : String.fromCodePoint(code)
}

const decode = (text: string): string =>
  text.includes('&')
    ? text.replace(
        /&(?:#[xX]([\da-fA-F]+)|#(\d+)|([a-zA-Z][a-zA-Z\d]*));/g,
        (match, hex?: string, decimal?: string, name?: string) => {
          if (hex !== undefined) return codePoint(Number.parseInt(hex, 16))
          if (decimal !== undefined) return codePoint(Number.parseInt(decimal, 10))
          return ENTITIES[name as string] ?? match
        },
      )
    : text

class TextNode implements HtmlText {
  readonly nodeType = TEXT
  readonly childNodes: HtmlNode[] = []
  parentNode: ElementNode | null = null
  nextSibling: HtmlNode | null = null

  constructor(public data: string) {}
}

class ElementNode implements HtmlElement {
  readonly nodeType = ELEMENT
  readonly childNodes: HtmlNode[] = []
  readonly tagName: string
  parentNode: ElementNode | null = null
  nextSibling: HtmlNode | null = null
  slot = -1

  constructor(
    readonly name: string,
    readonly attributes: Map<string, string> = new Map(),
  ) {
    this.tagName = name.toUpperCase()
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name.toLowerCase()) ?? null
  }

  get textContent(): string {
    return this.childNodes
      .map((node) =>
        node.nodeType === TEXT ? (node as TextNode).data : (node as ElementNode).textContent,
      )
      .join('')
  }
}

const VOID = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
])

const RAW = new Set(['script', 'style'])
const ESCAPABLE_RAW = new Set(['textarea', 'title'])

const CLOSES_PARAGRAPH = new Set([
  'address',
  'article',
  'aside',
  'blockquote',
  'center',
  'dd',
  'details',
  'dialog',
  'dir',
  'div',
  'dl',
  'dt',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hgroup',
  'hr',
  'li',
  'main',
  'menu',
  'nav',
  'ol',
  'p',
  'pre',
  'section',
  'summary',
  'table',
  'ul',
])

const FORMATTING = new Set([
  'a',
  'b',
  'big',
  'code',
  'em',
  'font',
  'i',
  'nobr',
  's',
  'small',
  'strike',
  'strong',
  'tt',
  'u',
])
const MARKERS = new Set(['caption', 'object', 'table', 'td', 'template', 'th'])
const MAX_ACTIVE = 64

const HEADINGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
const HEAD_CONTENT = new Set([
  'base',
  'link',
  'meta',
  'noscript',
  'script',
  'style',
  'template',
  'title',
])
const SCOPE = new Set(['button', 'caption', 'html', 'object', 'table', 'td', 'template', 'th'])
const LIST_SCOPE = new Set([...SCOPE, 'menu', 'ol', 'ul'])
const ITEM_STOPS = new Set([
  'blockquote',
  'body',
  'dir',
  'html',
  'menu',
  'ol',
  'table',
  'td',
  'th',
  'ul',
])
const DEFINITION_STOPS = new Set(['blockquote', 'body', 'dl', 'html', 'table', 'td', 'th'])
const KEEPS_FORMATTING = new Set([
  ...CLOSES_PARAGRAPH,
  'base',
  'caption',
  'head',
  'link',
  'meta',
  'script',
  'style',
  'tbody',
  'td',
  'tfoot',
  'th',
  'thead',
  'title',
  'tr',
])
const TABLE = new Set(['table'])
const NOWHERE = new Set<string>()
const TABLE_PARTS = new Set(['caption', 'td', 'tbody', 'tfoot', 'th', 'thead', 'tr'])
const TERMS = new Set(['dd', 'dt'])
const CELLS = new Set(['td', 'th'])
const SECTIONS = new Set(['tbody', 'tfoot', 'thead'])

const isSpace = (code: number): boolean =>
  code === 32 || code === 9 || code === 10 || code === 12 || code === 13

const isLetter = (code: number): boolean =>
  (code >= 65 && code <= 90) || (code >= 97 && code <= 122)

interface Tag {
  name: string
  attributes: Map<string, string>
  end: number
}

const readTag = (html: string, start: number): Tag | null => {
  const length = html.length
  let i = start + 1
  while (i < length && !isSpace(html.charCodeAt(i)) && html[i] !== '/' && html[i] !== '>') i++
  const name = html.slice(start + 1, i).toLowerCase()
  const attributes = new Map<string, string>()
  for (;;) {
    while (i < length && (isSpace(html.charCodeAt(i)) || html[i] === '/')) i++
    if (i >= length) return null
    if (html[i] === '>') return { name, attributes, end: i + 1 }
    const from = i
    i++
    while (
      i < length &&
      !isSpace(html.charCodeAt(i)) &&
      html[i] !== '/' &&
      html[i] !== '>' &&
      html[i] !== '='
    ) {
      i++
    }
    const key = html.slice(from, i).toLowerCase()
    while (i < length && isSpace(html.charCodeAt(i))) i++
    let value = ''
    if (html[i] === '=') {
      i++
      while (i < length && isSpace(html.charCodeAt(i))) i++
      const quote = html[i]
      if (quote === '"' || quote === "'") {
        const close = html.indexOf(quote, i + 1)
        if (close === -1) return null
        value = html.slice(i + 1, close)
        i = close + 1
      } else {
        const begin = i
        while (i < length && !isSpace(html.charCodeAt(i)) && html[i] !== '>') i++
        value = html.slice(begin, i)
      }
    }
    if (!attributes.has(key)) attributes.set(key, decode(value))
  }
}

/**
 * Reads HTML into a tree the parser of the editor can walk, with no DOM, so it runs on a server. It is the forgiving
 * reader of the HTML spec in short: it closes the paragraphs and list items that the markup leaves open, skips
 * comments, scripts and styles, decodes the numeric entities and the usual named ones, and gives up on a tag that is
 * cut off, and it reopens a bold, italic or link that a paragraph closed by itself. It does not repair every kind of broken
 * markup the way a browser does (formatting tags that cross each other are not rearranged). Nesting deeper than 128 levels is flattened. Nothing it reads reaches the output but the
 * text and the links that the editor model keeps, so a reading that differs from a browser's can only change the
 * structure of the result, never make it unsafe.
 */
export const parseHtml = (html: string): HtmlElement => {
  const root = new ElementNode('body')
  const stack: ElementNode[] = [root]
  const top = (): ElementNode => stack[stack.length - 1]
  const active: (ElementNode | null)[] = []
  const onStack = (element: ElementNode): boolean => stack[element.slot] === element
  const push = (element: ElementNode): void => {
    element.slot = stack.length
    stack.push(element)
  }

  const append = (parent: ElementNode, child: TextNode | ElementNode): void => {
    const previous = parent.childNodes[parent.childNodes.length - 1] as
      TextNode | ElementNode | undefined
    if (previous) previous.nextSibling = child
    child.parentNode = parent
    parent.childNodes.push(child)
  }

  const text = (raw: string): void => {
    if (!raw) return
    const data = decode(raw)
    if (top().name === 'head' && data.trim()) stack.pop()
    const previous = top().childNodes[top().childNodes.length - 1]
    if (previous?.nodeType === TEXT) (previous as TextNode).data += data
    else {
      reconstruct()
      append(top(), new TextNode(data))
    }
  }

  const openIndex = (names: ReadonlySet<string> | string, stops: ReadonlySet<string>): number => {
    for (let i = stack.length - 1; i > 0; i--) {
      const name = stack[i].name
      if (typeof names === 'string' ? name === names : names.has(name)) return i
      if (stops.has(name)) return -1
    }
    return -1
  }

  const clearToMarker = (): void => {
    while (active.length && active.pop() !== null) continue
  }

  const closeTo = (index: number): void => {
    if (index <= 0) return
    for (let i = stack.length - 1; i >= index; i--) if (MARKERS.has(stack[i].name)) clearToMarker()
    stack.length = index
  }

  const forget = (name: string): void => {
    for (let i = active.length - 1; i >= 0; i--) {
      const entry = active[i]
      if (entry === null) return
      if (entry.name === name) {
        active.splice(i, 1)
        return
      }
    }
  }

  function reconstruct(): void {
    const last = active[active.length - 1]
    if (!last || onStack(last)) return
    let start = active.length - 1
    while (start > 0) {
      const previous = active[start - 1]
      if (!previous || onStack(previous)) break
      start--
    }
    for (let k = start; k < active.length && stack.length < MAX_DEPTH; k++) {
      const entry = active[k] as ElementNode
      const clone = new ElementNode(entry.name, entry.attributes)
      append(top(), clone)
      push(clone)
      active[k] = clone
    }
  }

  const closeParagraph = (): void => closeTo(openIndex('p', SCOPE))

  const open = (name: string, attributes: Map<string, string>): ElementNode | undefined => {
    if (name === 'html') return undefined
    if (name === 'body') {
      closeTo(openIndex('head', NOWHERE))
      return undefined
    }
    if (top().name === 'head' && !HEAD_CONTENT.has(name)) stack.pop()
    if (CLOSES_PARAGRAPH.has(name)) closeParagraph()
    if (HEADINGS.has(name) && HEADINGS.has(top().name)) stack.pop()
    if (name === 'li') closeTo(openIndex('li', ITEM_STOPS))
    else if (name === 'dd' || name === 'dt') {
      closeTo(openIndex(TERMS, DEFINITION_STOPS))
    } else if (name === 'td' || name === 'th') closeTo(openIndex(CELLS, TABLE))
    else if (name === 'tr') closeTo(openIndex('tr', TABLE))
    else if (name === 'thead' || name === 'tbody' || name === 'tfoot') {
      closeTo(openIndex(SECTIONS, TABLE))
    } else if (name === 'a') {
      closeTo(openIndex('a', SCOPE))
      forget('a')
    }
    if (!KEEPS_FORMATTING.has(name)) reconstruct()

    const element = new ElementNode(name, attributes)
    append(top(), element)
    if (!VOID.has(name) && stack.length < MAX_DEPTH) {
      push(element)
      if (MARKERS.has(name)) active.push(null)
      else if (FORMATTING.has(name)) {
        if (active.length >= MAX_ACTIVE) active.shift()
        active.push(element)
      }
    }
    return element
  }

  const close = (name: string): void => {
    if (name === 'html' || name === 'body') return
    if (name === 'br') {
      open('br', new Map())
      return
    }
    if (FORMATTING.has(name)) forget(name)
    const stops =
      name === 'table'
        ? NOWHERE
        : TABLE_PARTS.has(name)
          ? TABLE
          : name === 'li'
            ? LIST_SCOPE
            : SCOPE
    const index = openIndex(name, stops)
    if (index > 0) closeTo(index)
  }

  const length = html.length
  let i = 0
  while (i < length) {
    const lt = html.indexOf('<', i)
    if (lt === -1) {
      text(html.slice(i))
      break
    }
    if (lt > i) text(html.slice(i, lt))
    i = lt
    const next = html.charCodeAt(i + 1)
    if (html.startsWith('<!--', i)) {
      if (html.startsWith('<!-->', i)) i += 5
      else if (html.startsWith('<!--->', i)) i += 6
      else {
        const end = html.indexOf('-->', i + 4)
        i = end === -1 ? length : end + 3
      }
    } else if (next === 33 || next === 63) {
      const end = html.indexOf('>', i)
      i = end === -1 ? length : end + 1
    } else if (next === 47) {
      if (isLetter(html.charCodeAt(i + 2))) {
        const tag = readTag(html, i + 1)
        if (!tag) break
        close(tag.name)
        i = tag.end
      } else {
        const end = html.indexOf('>', i)
        i = end === -1 ? length : end + 1
      }
    } else if (isLetter(next)) {
      const tag = readTag(html, i)
      if (!tag) break
      i = tag.end
      const element = open(tag.name, tag.attributes)
      if (element && (RAW.has(tag.name) || ESCAPABLE_RAW.has(tag.name))) {
        const closing = new RegExp(`</${tag.name}(?=[\\s/>])`, 'gi')
        closing.lastIndex = i
        const found = closing.exec(html)
        const end = found ? found.index : length
        const raw = html.slice(i, end)
        if (raw) append(element, new TextNode(RAW.has(tag.name) ? raw : decode(raw)))
        i = end
      }
    } else {
      text('<')
      i++
    }
  }
  return root
}
