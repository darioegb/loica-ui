import { describe, expect, it } from 'vitest'
import type { Doc, EditorState } from '../richtexteditor-model'
import { BOLD, createState, ITALIC, withFont, withSize } from '../richtexteditor-model'
import { createNormalizer } from '../richtexteditor-normalize'
import { safeHref } from '../richtexteditor-serialize'

const text = (value: string, marks = 0, href?: string) => ({
  text: value,
  marks,
  ...(href ? { href } : {}),
})

describe('createNormalizer', () => {
  it('is null when nothing is restricted', () => {
    expect(createNormalizer({})).toBeNull()
  })

  it('returns the same objects when the content already complies', () => {
    const normalizer = createNormalizer({ allowedFormats: ['bold', 'heading2'] })!
    const doc: Doc = {
      blocks: [
        { type: 'heading2', runs: [text('a', BOLD)] },
        { type: 'paragraph', runs: [text('b')] },
      ],
    }
    expect(normalizer.doc(doc)).toBe(doc)
    const state = createState(doc)
    expect(normalizer.state(state)).toBe(state)
  })

  it('removes the marks, font and size that are not allowed', () => {
    const normalizer = createNormalizer({ allowedFormats: ['italic'] })!
    const styled = withSize(withFont(BOLD | ITALIC, 'serif'), 'huge')
    const doc = normalizer.doc({ blocks: [{ type: 'paragraph', runs: [text('a', styled)] }] })
    expect(doc.blocks[0].runs).toEqual([text('a', ITALIC)])
  })

  it('keeps the font and the size when they are allowed', () => {
    const normalizer = createNormalizer({ allowedFormats: ['font'] })!
    const styled = withSize(withFont(BOLD, 'serif'), 'huge')
    const doc = normalizer.doc({ blocks: [{ type: 'paragraph', runs: [text('a', styled)] }] })
    expect(doc.blocks[0].runs).toEqual([text('a', withFont(0, 'serif'))])
  })

  it('merges the runs that end up with the same style', () => {
    const normalizer = createNormalizer({ allowedFormats: [] })!
    const doc = normalizer.doc({
      blocks: [{ type: 'paragraph', runs: [text('a', BOLD), text('b'), text('c', ITALIC)] }],
    })
    expect(doc.blocks[0].runs).toEqual([text('abc')])
  })

  it('turns the blocks that are not allowed into paragraphs', () => {
    const normalizer = createNormalizer({ allowedFormats: [] })!
    const doc = normalizer.doc({
      blocks: (['quote', 'code', 'bullet', 'ordered'] as const).map((type) => ({
        type,
        runs: [text('a')],
      })),
    })
    expect(doc.blocks.map((block) => block.type)).toEqual(Array(4).fill('paragraph'))
  })

  it('moves a heading to the closest one that is allowed', () => {
    const only = (...levels: ('heading1' | 'heading2' | 'heading3')[]) =>
      createNormalizer({ allowedFormats: levels })!
    const typeOf = (
      normalizer: NonNullable<ReturnType<typeof createNormalizer>>,
      type: 'heading1' | 'heading2' | 'heading3',
    ) => normalizer.doc({ blocks: [{ type, runs: [] }] }).blocks[0].type
    expect(typeOf(only('heading2', 'heading3'), 'heading1')).toBe('heading2')
    expect(typeOf(only('heading1', 'heading2'), 'heading3')).toBe('heading2')
    expect(typeOf(only('heading1', 'heading3'), 'heading2')).toBe('heading3')
    expect(typeOf(only('heading2'), 'heading3')).toBe('heading2')
    expect(typeOf(only(), 'heading2')).toBe('paragraph')
  })

  it('removes the alignments that are not allowed', () => {
    const normalizer = createNormalizer({ allowedFormats: ['alignCenter'] })!
    const doc = normalizer.doc({
      blocks: [
        { type: 'paragraph', align: 'center', runs: [text('a')] },
        { type: 'paragraph', align: 'end', runs: [text('b')] },
        { type: 'heading2', align: 'justify', runs: [text('c')] },
      ],
    })
    expect(doc.blocks.map((block) => block.align)).toEqual(['center', undefined, undefined])
    expect(doc.blocks[2]).toEqual({ type: 'paragraph', runs: [text('c')] })
  })

  it('drops every link when links are not allowed', () => {
    const normalizer = createNormalizer({ allowedFormats: ['bold'] })!
    const doc = normalizer.doc({
      blocks: [{ type: 'paragraph', runs: [text('a', BOLD, 'https://a.test')] }],
    })
    expect(doc.blocks[0].runs).toEqual([text('a', BOLD)])
  })

  it('drops the links the policy refuses and keeps their text', () => {
    const normalizer = createNormalizer({ linkPolicy: { schemes: ['https'], relative: false } })!
    const doc = normalizer.doc({
      blocks: [
        {
          type: 'paragraph',
          runs: [
            text('a', 0, 'https://a.test'),
            text('b', 0, 'http://b.test'),
            text('c', 0, '/c'),
            text('d', 0, '//d.test'),
            text('e', 0, 'mailto:e@e.test'),
          ],
        },
      ],
    })
    expect(doc.blocks[0].runs).toEqual([text('a', 0, 'https://a.test'), text('bcde')])
  })

  it('strips the pending marks of the caret', () => {
    const normalizer = createNormalizer({ allowedFormats: ['italic'] })!
    const state: EditorState = {
      ...createState({ blocks: [{ type: 'paragraph', runs: [] }] }),
      pending: BOLD | ITALIC,
    }
    expect(normalizer.state(state).pending).toBe(ITALIC)
    expect(normalizer.state({ ...state, pending: null }).pending).toBeNull()
  })

  it('cuts the end of the content at the limit', () => {
    const normalizer = createNormalizer({ maxLength: 4 })!
    expect(normalizer.maxLength).toBe(4)
    const doc = normalizer.doc({
      blocks: [
        { type: 'paragraph', runs: [text('ab', BOLD)] },
        { type: 'paragraph', runs: [text('cd')] },
      ],
    })
    expect(doc.blocks.map((block) => block.runs)).toEqual([[text('ab', BOLD)], [text('c')]])
    const fits = { blocks: [{ type: 'paragraph' as const, runs: [text('abcd')] }] }
    expect(normalizer.doc(fits)).toBe(fits)
  })

  it('moves the caret that was in the part it cuts', () => {
    const normalizer = createNormalizer({ maxLength: 2 })!
    const state = createState({ blocks: [{ type: 'paragraph', runs: [text('abcd')] }] })
    const moved = normalizer.state({
      ...state,
      selection: { anchor: { block: 0, offset: 4 }, focus: { block: 0, offset: 4 } },
    })
    expect(moved.selection.focus).toEqual({ block: 0, offset: 2 })
  })

  it('ignores a limit that is not a number of characters', () => {
    expect(createNormalizer({ maxLength: -1 })).toBeNull()
    expect(createNormalizer({ maxLength: Number.NaN })).toBeNull()
    expect(createNormalizer({ maxLength: 2.9 })!.maxLength).toBe(2)
    expect(createNormalizer({ maxLength: 0 })!.maxLength).toBe(0)
  })

  it('says which formats and block types are allowed', () => {
    const normalizer = createNormalizer({ allowedFormats: ['heading2'] })!
    expect(normalizer.allows('heading2')).toBe(true)
    expect(normalizer.allows('bold')).toBe(false)
    expect(normalizer.accepts('heading2')).toBe(true)
    expect(normalizer.accepts('paragraph')).toBe(true)
    expect(normalizer.accepts('quote')).toBe(false)
  })
})

describe('safeHref with a policy', () => {
  it('limits the schemes, in any case', () => {
    const policy = { schemes: ['HTTPS'] }
    expect(safeHref('https://a.test', policy)).toBe('https://a.test')
    expect(safeHref('HTTPS://a.test', policy)).toBe('HTTPS://a.test')
    expect(safeHref('http://a.test', policy)).toBeUndefined()
    expect(safeHref('mailto:a@b.c', policy)).toBeUndefined()
    expect(safeHref('javascript:alert(1)', policy)).toBeUndefined()
  })

  it('allows more schemes than the default ones', () => {
    expect(safeHref('sms:123', { schemes: ['sms'] })).toBe('sms:123')
    expect(safeHref('https://a.test', { schemes: ['sms'] })).toBeUndefined()
  })

  it('refuses the addresses without a scheme when relative is false', () => {
    const policy = { relative: false }
    for (const url of ['/a', '#top', '?q=1', 'a/b', '//host.test', '\\\\host.test', './a']) {
      expect(safeHref(url, policy)).toBeUndefined()
      expect(safeHref(url)).toBe(url)
    }
    expect(safeHref('https://a.test', policy)).toBe('https://a.test')
  })
})
