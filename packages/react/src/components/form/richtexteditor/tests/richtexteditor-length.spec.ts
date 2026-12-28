import { describe, expect, it } from 'vitest'
import {
  docLength,
  fitText,
  selectionLength,
  trimBeforeCaret,
  truncateBlocks,
  truncateDoc,
} from '../richtexteditor-length'
import type { Block, Doc } from '../richtexteditor-model'
import { BOLD, collapseAt } from '../richtexteditor-model'

const block = (...texts: string[]): Block => ({
  type: 'paragraph',
  runs: texts.map((text, i) => ({ text, marks: i % 2 ? BOLD : 0 })),
})
const doc = (...blocks: Block[]): Doc => ({ blocks })
const texts = (blocks: readonly Block[]): string[] =>
  blocks.map((item) => item.runs.map((run) => run.text).join(''))

describe('docLength', () => {
  it('counts the text and one break between blocks', () => {
    expect(docLength(doc(block('ab')))).toBe(2)
    expect(docLength(doc(block('ab'), block('c', 'd'), block()))).toBe(2 + 2 + 0 + 2)
    expect(docLength(doc(block('a\nb')))).toBe(3)
  })
})

describe('selectionLength', () => {
  const value = doc(block('abc'), block('de'), block('fgh'))
  it('measures a range inside a block and across blocks', () => {
    const at = (block: number, offset: number) => ({ block, offset })
    expect(selectionLength(value, { anchor: at(0, 1), focus: at(0, 3) })).toBe(2)
    expect(selectionLength(value, { anchor: at(0, 1), focus: at(1, 1) })).toBe(2 + 1 + 1)
    expect(selectionLength(value, { anchor: at(2, 2), focus: at(0, 1) })).toBe(2 + 1 + 2 + 1 + 2)
    expect(selectionLength(value, collapseAt(at(1, 1)))).toBe(0)
  })
})

describe('fitText', () => {
  it('keeps the start that fits', () => {
    expect(fitText('abc', 5)).toBe('abc')
    expect(fitText('abc', 2)).toBe('ab')
    expect(fitText('abc', 0)).toBe('')
    expect(fitText('abc', -3)).toBe('')
  })

  it('does not cut a character made of two units', () => {
    expect(fitText('a😀b', 2)).toBe('a')
    expect(fitText('a😀b', 3)).toBe('a😀')
    expect(fitText('😀', 1)).toBe('')
  })
})

describe('truncateBlocks', () => {
  const blocks = [block('abc'), block('de'), block('fgh')]
  it('keeps what fits, counting the breaks', () => {
    expect(texts(truncateBlocks(blocks, 100))).toEqual(['abc', 'de', 'fgh'])
    expect(texts(truncateBlocks(blocks, 6))).toEqual(['abc', 'de'])
    expect(texts(truncateBlocks(blocks, 5))).toEqual(['abc', 'd'])
    expect(texts(truncateBlocks(blocks, 3))).toEqual(['abc'])
    expect(texts(truncateBlocks(blocks, 4))).toEqual(['abc', ''])
    expect(texts(truncateBlocks(blocks, 2))).toEqual(['ab'])
  })

  it('cuts inside a run and keeps the marks of the rest', () => {
    const [cut] = truncateBlocks([block('ab', 'cd')], 3)
    expect(cut.runs).toEqual([
      { text: 'ab', marks: 0 },
      { text: 'c', marks: BOLD },
    ])
  })

  it('does not leave half of a character at the end', () => {
    expect(texts(truncateBlocks([block('a😀')], 2))).toEqual(['a'])
  })

  it('keeps the first block even when there is no room', () => {
    expect(texts(truncateBlocks(blocks, 0))).toEqual([''])
    expect(truncateBlocks([], 3)).toEqual([])
  })
})

describe('truncateDoc', () => {
  it('returns the same document when it fits', () => {
    const value = doc(block('abc'))
    expect(truncateDoc(value, 3)).toBe(value)
    expect(texts(truncateDoc(value, 2).blocks)).toEqual(['ab'])
  })
})

describe('trimBeforeCaret', () => {
  it('removes the excess before the caret and moves the caret', () => {
    const value = doc(block('abcdef'))
    const result = trimBeforeCaret(value, collapseAt({ block: 0, offset: 4 }), 2)
    expect(texts(result.doc.blocks)).toEqual(['abef'])
    expect(result.selection.focus).toEqual({ block: 0, offset: 2 })
  })

  it('removes only what the block has before the caret', () => {
    const result = trimBeforeCaret(
      doc(block('ab'), block('cdef')),
      collapseAt({ block: 1, offset: 1 }),
      3,
    )
    expect(texts(result.doc.blocks)).toEqual(['ab', 'def'])
    expect(result.selection.focus).toEqual({ block: 1, offset: 0 })
    const same = doc(block('ab'))
    expect(trimBeforeCaret(same, collapseAt({ block: 0, offset: 0 }), 2).doc).toBe(same)
  })
})
