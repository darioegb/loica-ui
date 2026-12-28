import type { Block, Doc, Run, Selection } from './richtexteditor-model'
import {
  blockLength,
  collapseAt,
  normalizeRuns,
  orderSelection,
  sliceRuns,
  spliceRuns,
} from './richtexteditor-model'

/** The characters of the text, in UTF-16 units like the `maxLength` of an input, with one for each break between blocks. */
export const docLength = (doc: Doc): number =>
  doc.blocks.reduce((total, block) => total + blockLength(block), doc.blocks.length - 1)

export const selectionLength = (doc: Doc, selection: Selection): number => {
  const { start, end } = orderSelection(selection)
  if (start.block === end.block) return end.offset - start.offset
  let total = blockLength(doc.blocks[start.block]) - start.offset + end.offset + 1
  for (let i = start.block + 1; i < end.block; i++) total += blockLength(doc.blocks[i]) + 1
  return total
}

const endsWithHighSurrogate = (text: string): boolean => /[\uD800-\uDBFF]$/.test(text)

/** The start of `text` that fits in `room` units, without cutting a character made of two. */
export const fitText = (text: string, room: number): string => {
  if (text.length <= room) return text
  const head = text.slice(0, Math.max(room, 0))
  return endsWithHighSurrogate(head) ? head.slice(0, -1) : head
}

const truncateRuns = (runs: readonly Run[], room: number): Run[] => {
  const kept = sliceRuns(runs, 0, room)
  const tail = kept[kept.length - 1]
  if (tail && endsWithHighSurrogate(tail.text)) {
    kept[kept.length - 1] = { ...tail, text: tail.text.slice(0, -1) }
  }
  return normalizeRuns(kept)
}

/** The start of the blocks that fits in `room` characters, counting the breaks between them. */
export const truncateBlocks = (blocks: readonly Block[], room: number): Block[] => {
  const out: Block[] = []
  let left = room
  for (const block of blocks) {
    if (out.length) {
      if (left < 1) break
      left -= 1
    }
    const length = blockLength(block)
    if (length <= left) {
      out.push(block)
      left -= length
    } else {
      out.push({ ...block, runs: truncateRuns(block.runs, left) })
      break
    }
  }
  return out
}

export const truncateDoc = (doc: Doc, max: number): Doc =>
  docLength(doc) <= max ? doc : { blocks: truncateBlocks(doc.blocks, max) }

/** Removes up to `excess` characters before the caret, in its block: what a composition has just added. */
export const trimBeforeCaret = (
  doc: Doc,
  caret: Selection,
  excess: number,
): { doc: Doc; selection: Selection } => {
  const { block: index, offset } = caret.focus
  const block = doc.blocks[index]
  const removed = Math.min(excess, offset)
  if (!removed) return { doc, selection: caret }
  const blocks = doc.blocks.map((item, i) =>
    i === index ? { ...block, runs: spliceRuns(block.runs, offset - removed, offset, []) } : item,
  )
  return { doc: { blocks }, selection: collapseAt({ block: index, offset: offset - removed }) }
}
