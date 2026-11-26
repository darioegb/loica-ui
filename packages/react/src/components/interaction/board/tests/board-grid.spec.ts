import type { BoardMove, BoardNote } from '../board-grid'
import { neighbour, notesOf, parseAreas, placeNote, singleRow, stepMove } from '../board-grid'
import { businessModelCanvas, kanban } from '../board-templates'

const note = (id: string, zone: string): BoardNote => ({ id, text: id, zone })
const ids = (notes: BoardNote[]): string[] => notes.map((item) => item.id)

describe('parseAreas', () => {
  it('finds the box of every zone and ignores empty cells', () => {
    const grid = parseAreas(['a a b', 'a . b'])
    expect(grid.columns).toBe(3)
    expect(grid.rows).toBe(2)
    expect(grid.boxes).toEqual([
      { bottom: 1, left: 0, name: 'a', right: 1, top: 0 },
      { bottom: 1, left: 2, name: 'b', right: 2, top: 0 },
    ])
  })

  it('has no zones in a board with no rows', () => {
    expect(singleRow([]).boxes).toEqual([])
  })
})

describe('neighbour', () => {
  const grid = parseAreas(businessModelCanvas.areas)

  it('goes to the zone that shares a row', () => {
    expect(neighbour(grid, 'partners', 'right')).toBe('activities')
    expect(neighbour(grid, 'resources', 'left')).toBe('partners')
    expect(neighbour(grid, 'propositions', 'right')).toBe('relationships')
  })

  it('goes to the zone that shares a column', () => {
    expect(neighbour(grid, 'activities', 'down')).toBe('resources')
    expect(neighbour(grid, 'resources', 'up')).toBe('activities')
    expect(neighbour(grid, 'resources', 'down')).toBe('costs')
  })

  it('falls back to the closest zone that lies that way', () => {
    expect(neighbour(grid, 'costs', 'up')).toBe('partners')
    expect(neighbour(parseAreas(['a .', '. b']), 'a', 'right')).toBe('b')
  })

  it('has no neighbour at the edge or for an unknown zone', () => {
    expect(neighbour(grid, 'partners', 'left')).toBeUndefined()
    expect(neighbour(grid, 'nope', 'left')).toBeUndefined()
  })
})

describe('placeNote', () => {
  const notes = [note('a', 'todo'), note('b', 'todo'), note('c', 'done')]

  it('reorders inside a zone', () => {
    expect(ids(placeNote(notes, 'a', 'todo', 1))).toEqual(['b', 'a', 'c'])
  })

  it('moves a note to a zone at a position', () => {
    const moved = placeNote(notes, 'a', 'done', 0)
    expect(ids(moved)).toEqual(['b', 'a', 'c'])
    expect(moved[1].zone).toBe('done')
  })

  it('puts the note at the end of a zone, and in an empty one', () => {
    expect(ids(placeNote(notes, 'a', 'done', 5))).toEqual(['b', 'c', 'a'])
    expect(placeNote(notes, 'a', 'doing', 0)[2].zone).toBe('doing')
  })

  it('leaves the list alone for an unknown note', () => {
    expect(placeNote(notes, 'x', 'done', 0)).toEqual(notes)
  })

  it('lists the notes of a zone', () => {
    expect(ids(notesOf(notes, 'todo'))).toEqual(['a', 'b'])
  })
})

describe('stepMove', () => {
  const grid = parseAreas(kanban.areas)
  const notes = [note('a', 'todo'), note('b', 'todo'), note('c', 'doing'), note('d', 'doing')]
  const move = (zone: string, index: number): BoardMove => ({
    height: 10,
    id: 'a',
    index,
    mode: 'keyboard',
    zone,
  })

  it('moves down and up inside the zone', () => {
    expect(stepMove(notes, grid, move('todo', 0), 'down')).toEqual({ index: 1, zone: 'todo' })
    expect(stepMove(notes, grid, move('todo', 1), 'up')).toEqual({ index: 0, zone: 'todo' })
  })

  it('goes to the next zone keeping the position, limited to its size', () => {
    expect(stepMove(notes, grid, move('todo', 0), 'right')).toEqual({ index: 0, zone: 'doing' })
    expect(stepMove(notes, grid, move('todo', 1), 'right')).toEqual({ index: 1, zone: 'doing' })
    expect(stepMove(notes, grid, move('todo', 1), 'right')).toEqual({ index: 1, zone: 'doing' })
  })

  it('crosses to the zone above or below at the edge of the list', () => {
    const stacked = parseAreas(['a', 'b'])
    const many = [note('a', 'a'), note('x', 'b'), note('y', 'b')]
    expect(stepMove(many, stacked, move('a', 0), 'down')).toEqual({ index: 0, zone: 'b' })
    expect(stepMove(many, stacked, move('b', 0), 'up')).toEqual({ index: 0, zone: 'a' })
  })

  it('stops where there is no zone', () => {
    expect(stepMove(notes, grid, move('todo', 0), 'left')).toBeUndefined()
    expect(stepMove(notes, grid, move('todo', 0), 'up')).toBeUndefined()
  })
})
