import {
  clampWidth,
  columnWidth,
  getRowWindow,
  measureColumns,
  moveCell,
  orderColumns,
  pinnedEdges,
  renderedRows,
  resizeStep,
  toggledSelection,
} from '../datagrid-layout'
import type { DataGridColumn } from '../datagrid-types'

const column = (
  id: string,
  extra: Partial<DataGridColumn<unknown>> = {},
): DataGridColumn<unknown> => ({
  header: id,
  id,
  ...extra,
})

describe('orderColumns', () => {
  it('puts the pinned columns at the edges and keeps the rest in order', () => {
    const ordered = orderColumns([
      column('a'),
      column('b', { pinned: 'end' }),
      column('c', { pinned: 'start' }),
      column('d'),
    ])
    expect(ordered.map((item) => item.id)).toEqual(['c', 'a', 'd', 'b'])
  })
})

describe('widths', () => {
  it('uses the width of the column, then the default', () => {
    expect(columnWidth(column('a', { width: 100 }), {})).toBe(100)
    expect(columnWidth(column('a'), {})).toBe(160)
  })

  it('lets a resized width win and keeps it inside the limits', () => {
    const item = column('a', { maxWidth: 300, minWidth: 80, width: 100 })
    expect(columnWidth(item, { a: 200 })).toBe(200)
    expect(clampWidth(item, 10)).toBe(80)
    expect(clampWidth(item, 900)).toBe(300)
  })

  it('never goes under the minimum when the maximum is smaller', () => {
    expect(clampWidth(column('a', { maxWidth: 10, minWidth: 50 }), 500)).toBe(50)
  })
})

describe('measureColumns', () => {
  const columns = [
    column('a', { pinned: 'start', width: 100 }),
    column('b', { width: 200 }),
    column('c', { pinned: 'end', width: 120 }),
    column('d', { pinned: 'end', width: 80 }),
  ]

  it('builds the template, the total and the pinned offsets', () => {
    const metrics = measureColumns(columns, {}, true)
    expect(metrics.columns).toBe('48px 100px 200px 120px 80px')
    expect(metrics.total).toBe(548)
    expect(metrics.offsets).toEqual({ 0: 0, 1: 48, 3: 80, 4: 0 })
    expect(metrics.edgeStart).toBe(148)
    expect(metrics.edgeEnd).toBe(200)
  })

  it('has no selection column unless it is asked for', () => {
    const metrics = measureColumns(columns, { b: 300 }, false)
    expect(metrics.columns).toBe('100px 300px 120px 80px')
    expect(metrics.offsets).toEqual({ 0: 0, 2: 80, 3: 0 })
  })
})

describe('getRowWindow', () => {
  it('covers the viewport and an overscan on both sides', () => {
    expect(getRowWindow(50, 400, 40, 1000)).toEqual({ end: 50 + 10 + 6, start: 44 })
  })

  it('stays inside the rows', () => {
    expect(getRowWindow(0, 400, 40, 5)).toEqual({ end: 5, start: 0 })
    expect(getRowWindow(900, 400, 40, 10)).toEqual({ end: 10, start: 3 })
    expect(getRowWindow(0, 400, 40, 0)).toEqual({ end: 0, start: 0 })
  })
})

describe('renderedRows', () => {
  const window = { end: 20, start: 10 }

  it('lists the rows of the window', () => {
    expect(renderedRows(window, 12, 100)).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19])
  })

  it('keeps the active row out of the window, in order', () => {
    expect(renderedRows(window, 2, 100)[0]).toBe(2)
    expect(renderedRows(window, 80, 100)[10]).toBe(80)
  })

  it('ignores the header and a row that is gone', () => {
    expect(renderedRows(window, -1, 100)).toHaveLength(10)
    expect(renderedRows(window, 500, 100)).toHaveLength(10)
  })
})

describe('moveCell', () => {
  const context = { colCount: 4, page: 5, rowCount: 20, rtl: false }

  it('moves one cell with the arrows and stops at the edges', () => {
    expect(moveCell('ArrowDown', { col: 1, row: -1 }, false, context)).toEqual({ col: 1, row: 0 })
    expect(moveCell('ArrowUp', { col: 1, row: 0 }, false, context)).toEqual({ col: 1, row: -1 })
    expect(moveCell('ArrowUp', { col: 1, row: -1 }, false, context)).toEqual({ col: 1, row: -1 })
    expect(moveCell('ArrowRight', { col: 3, row: 2 }, false, context)).toEqual({ col: 3, row: 2 })
    expect(moveCell('ArrowLeft', { col: 0, row: 2 }, false, context)).toEqual({ col: 0, row: 2 })
    expect(moveCell('ArrowDown', { col: 0, row: 19 }, false, context)).toEqual({ col: 0, row: 19 })
  })

  it('swaps the horizontal arrows in a right to left grid', () => {
    const rtl = { ...context, rtl: true }
    expect(moveCell('ArrowLeft', { col: 1, row: 0 }, false, rtl)).toEqual({ col: 2, row: 0 })
    expect(moveCell('ArrowRight', { col: 1, row: 0 }, false, rtl)).toEqual({ col: 0, row: 0 })
  })

  it('jumps a page and to the corners', () => {
    expect(moveCell('PageDown', { col: 0, row: 2 }, false, context)).toEqual({ col: 0, row: 7 })
    expect(moveCell('PageUp', { col: 0, row: 2 }, false, context)).toEqual({ col: 0, row: -1 })
    expect(moveCell('Home', { col: 2, row: 4 }, false, context)).toEqual({ col: 0, row: 4 })
    expect(moveCell('End', { col: 2, row: 4 }, false, context)).toEqual({ col: 3, row: 4 })
    expect(moveCell('Home', { col: 2, row: 4 }, true, context)).toEqual({ col: 0, row: -1 })
    expect(moveCell('End', { col: 2, row: 4 }, true, context)).toEqual({ col: 3, row: 19 })
  })

  it('ignores any other key', () => {
    expect(moveCell('a', { col: 0, row: 0 }, false, context)).toBeNull()
  })
})

describe('resizeStep', () => {
  it('is a step with the horizontal arrows and nothing with other keys', () => {
    expect(resizeStep('ArrowRight')).toBe(16)
    expect(resizeStep('ArrowLeft')).toBe(-16)
    expect(resizeStep('ArrowDown')).toBe(0)
  })
})

describe('pinnedEdges', () => {
  it('finds the last pinned column at the start and the first at the end', () => {
    const columns = [
      column('a', { pinned: 'start' }),
      column('b', { pinned: 'start' }),
      column('c'),
      column('d', { pinned: 'end' }),
    ]
    expect(pinnedEdges(columns, 0)).toEqual({ firstEnd: 3, lastStart: 1 })
    expect(pinnedEdges(columns, 1)).toEqual({ firstEnd: 4, lastStart: 2 })
  })

  it('says there is none when nothing is pinned', () => {
    expect(pinnedEdges([column('a')], 0)).toEqual({ firstEnd: -1, lastStart: -1 })
    expect(pinnedEdges([column('a')], 1)).toEqual({ firstEnd: -1, lastStart: 0 })
  })
})

describe('toggledSelection', () => {
  it('adds the rows that are missing', () => {
    expect(toggledSelection(['1'], ['1', '2', '3'], new Set(['1']))).toEqual(['1', '2', '3'])
  })

  it('drops the rows when every one is selected, and keeps the others', () => {
    expect(toggledSelection(['9', '1', '2'], ['1', '2'], new Set(['9', '1', '2']))).toEqual(['9'])
  })

  it('selects nothing when there are no rows', () => {
    expect(toggledSelection(['9'], [], new Set(['9']))).toEqual(['9'])
  })
})
