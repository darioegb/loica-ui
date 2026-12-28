import type { Align, Block, BlockType, Doc, EditorState, Run } from './richtexteditor-model'
import {
  BOLD,
  clampSelection,
  CODE,
  FONT_MASK,
  ITALIC,
  normalizeRuns,
  SIZE_MASK,
  UNDERLINE,
} from './richtexteditor-model'
import { truncateDoc } from './richtexteditor-length'
import { safeHref } from './richtexteditor-serialize'
import type { RichTextFormat, RichTextLinkPolicy } from './richtexteditor-types'

export interface RichTextRestrictions {
  allowedFormats?: readonly RichTextFormat[]
  linkPolicy?: RichTextLinkPolicy
  maxLength?: number
}

export interface Normalizer {
  linkPolicy: RichTextLinkPolicy | undefined
  accepts: (type: BlockType) => boolean
  allows: (format: RichTextFormat) => boolean
  doc: (doc: Doc) => Doc
  maxLength: number | undefined
  state: (state: EditorState) => EditorState
}

const HEADINGS = ['heading1', 'heading2', 'heading3'] as const

const BLOCK_FORMATS: Partial<Record<BlockType, RichTextFormat>> = {
  heading1: 'heading1',
  heading2: 'heading2',
  heading3: 'heading3',
  quote: 'quote',
  code: 'codeBlock',
  bullet: 'bullet',
  ordered: 'ordered',
}

const ALIGN_FORMATS: Record<Align, RichTextFormat> = {
  center: 'alignCenter',
  end: 'alignEnd',
  justify: 'alignJustify',
}

const MARK_FORMATS: [RichTextFormat, number][] = [
  ['bold', BOLD],
  ['italic', ITALIC],
  ['underline', UNDERLINE],
  ['code', CODE],
  ['font', FONT_MASK],
  ['size', SIZE_MASK],
]

/**
 * What the content may hold, as functions over the model: the one place where `allowedFormats` and `linkPolicy` are
 * enforced, so the editor and anything that reads HTML apply the same rules. A function returns what it receives when
 * nothing changes, so the renderer keeps its elements. It is `null` when nothing is restricted.
 */
export const createNormalizer = ({
  allowedFormats,
  linkPolicy,
  maxLength: limit,
}: RichTextRestrictions): Normalizer | null => {
  const maxLength = limit !== undefined && limit >= 0 ? Math.floor(limit) : undefined
  if (!allowedFormats && !linkPolicy && maxLength === undefined) return null
  const allowed = allowedFormats ? new Set(allowedFormats) : null
  const allows = (format: RichTextFormat): boolean => !allowed || allowed.has(format)
  const stripped = MARK_FORMATS.reduce(
    (mask, [format, bits]) => (allows(format) ? mask : mask | bits),
    0,
  )
  const linkable = (href: string | undefined): boolean =>
    !href || (allows('link') && safeHref(href, linkPolicy) !== undefined)

  const accepts = (type: BlockType): boolean => {
    const format = BLOCK_FORMATS[type]
    return !format || allows(format)
  }

  const typeOf = (type: BlockType): BlockType => {
    if (accepts(type)) return type
    if (!type.startsWith('heading')) return 'paragraph'
    const level = Number(type.slice(-1))
    let best: BlockType = 'paragraph'
    let distance = Infinity
    HEADINGS.forEach((heading, i) => {
      const gap = Math.abs(i + 1 - level)
      if (accepts(heading) && gap <= distance) {
        best = heading
        distance = gap
      }
    })
    return best
  }

  const runOf = (run: Run): Run => {
    if (!(run.marks & stripped) && linkable(run.href)) return run
    return {
      text: run.text,
      marks: run.marks & ~stripped,
      ...(linkable(run.href) && run.href ? { href: run.href } : {}),
    }
  }

  const blockOf = (block: Block): Block => {
    const type = typeOf(block.type)
    const align = block.align && allows(ALIGN_FORMATS[block.align]) ? block.align : undefined
    const runs = block.runs.map(runOf)
    if (
      type === block.type &&
      align === block.align &&
      runs.every((run, i) => run === block.runs[i])
    ) {
      return block
    }
    return { type, ...(align ? { align } : {}), runs: normalizeRuns(runs) }
  }

  const doc = (value: Doc): Doc => {
    const blocks = value.blocks.map(blockOf)
    const clean = blocks.every((block, i) => block === value.blocks[i]) ? value : { blocks }
    return maxLength === undefined ? clean : truncateDoc(clean, maxLength)
  }

  const state = (value: EditorState): EditorState => {
    const next = doc(value.doc)
    const pending = value.pending === null ? null : value.pending & ~stripped
    return next === value.doc && pending === value.pending
      ? value
      : {
          ...value,
          doc: next,
          pending,
          selection: next === value.doc ? value.selection : clampSelection(next, value.selection),
        }
  }

  return { accepts, allows, doc, linkPolicy, maxLength, state }
}
