import type { ColorScheme } from '../../../theme'

export interface BoardNote {
  /** Color of the note, a key of the theme palette. */
  color?: ColorScheme
  id: string
  text: string
  /** The `name` of the zone the note is in. */
  zone: string
}

export type BoardDirection = 'down' | 'left' | 'right' | 'up'

export interface ZoneBox {
  bottom: number
  left: number
  name: string
  right: number
  top: number
}

export interface BoardGrid {
  boxes: ZoneBox[]
  columns: number
  rows: number
}

const EMPTY_CELL = '.'

const cells = (row: string): string[] => row.trim().split(/\s+/)

export function parseAreas(areas: readonly string[]): BoardGrid {
  const boxes = new Map<string, ZoneBox>()
  let columns = 0
  areas.forEach((row, top) => {
    const names = cells(row)
    columns = Math.max(columns, names.length)
    names.forEach((name, left) => {
      if (name === EMPTY_CELL) return
      const box = boxes.get(name)
      if (!box) boxes.set(name, { bottom: top, left, name, right: left, top })
      else {
        box.bottom = Math.max(box.bottom, top)
        box.left = Math.min(box.left, left)
        box.right = Math.max(box.right, left)
        box.top = Math.min(box.top, top)
      }
    })
  })
  return { boxes: [...boxes.values()], columns, rows: areas.length }
}

export const singleRow = (names: readonly string[]): BoardGrid =>
  parseAreas(names.length > 0 ? [names.join(' ')] : [])

const overlaps = (startA: number, endA: number, startB: number, endB: number): boolean =>
  startA <= endB && startB <= endA

const gapAlong = (box: ZoneBox, other: ZoneBox, direction: BoardDirection): number => {
  if (direction === 'left') return box.left - other.right
  if (direction === 'right') return other.left - box.right
  if (direction === 'up') return box.top - other.bottom
  return other.top - box.bottom
}

const sharesLane = (box: ZoneBox, other: ZoneBox, direction: BoardDirection): boolean =>
  direction === 'left' || direction === 'right'
    ? overlaps(box.top, box.bottom, other.top, other.bottom)
    : overlaps(box.left, box.right, other.left, other.right)

const crossGap = (box: ZoneBox, other: ZoneBox, direction: BoardDirection): number => {
  const horizontal = direction === 'left' || direction === 'right'
  if (sharesLane(box, other, direction)) {
    return horizontal ? Math.abs(box.top - other.top) : Math.abs(box.left - other.left)
  }
  return horizontal
    ? Math.min(Math.abs(box.top - other.bottom), Math.abs(other.top - box.bottom))
    : Math.min(Math.abs(box.left - other.right), Math.abs(other.left - box.right))
}

/**
 * The zone next to `name` in a direction: the closest one that shares a row (or a column), and
 * when none does, the closest one that lies that way.
 */
export function neighbour(
  grid: BoardGrid,
  name: string,
  direction: BoardDirection,
): string | undefined {
  const box = grid.boxes.find((candidate) => candidate.name === name)
  if (!box) return undefined
  const ahead = grid.boxes.filter(
    (other) => other.name !== name && gapAlong(box, other, direction) > 0,
  )
  const lane = ahead.filter((other) => sharesLane(box, other, direction))
  const pool = lane.length > 0 ? lane : ahead
  const ranked = [...pool].sort(
    (a, b) =>
      gapAlong(box, a, direction) - gapAlong(box, b, direction) ||
      crossGap(box, a, direction) - crossGap(box, b, direction) ||
      a.top - b.top ||
      a.left - b.left,
  )
  return ranked[0]?.name
}

export const notesOf = (notes: readonly BoardNote[], zone: string): BoardNote[] =>
  notes.filter((note) => note.zone === zone)

/**
 * Puts a note in a zone as its `index`-th note (counted among the others of that zone). The order of
 * the array is the order the notes show in, so only the position of the note changes.
 */
export function placeNote(
  notes: readonly BoardNote[],
  id: string,
  zone: string,
  index: number,
): BoardNote[] {
  const note = notes.find((candidate) => candidate.id === id)
  if (!note) return [...notes]
  const others = notes.filter((candidate) => candidate.id !== id)
  const moved = { ...note, zone }
  const inZone = notesOf(others, zone)
  const before = inZone[index]
  if (before) {
    const at = others.indexOf(before)
    return [...others.slice(0, at), moved, ...others.slice(at)]
  }
  const last = inZone[inZone.length - 1]
  const at = last ? others.indexOf(last) + 1 : others.length
  return [...others.slice(0, at), moved, ...others.slice(at)]
}

export interface BoardMove {
  /** The note is in the air: `pointer` follows the finger or the mouse, `keyboard` the arrow keys. */
  mode: 'keyboard' | 'pointer'
  height: number
  id: string
  index: number
  zone: string
}

export function stepMove(
  notes: readonly BoardNote[],
  grid: BoardGrid,
  move: BoardMove,
  direction: BoardDirection,
): Pick<BoardMove, 'index' | 'zone'> | undefined {
  const count = notesOf(notes, move.zone).filter((note) => note.id !== move.id).length
  if (direction === 'up' && move.index > 0) return { index: move.index - 1, zone: move.zone }
  if (direction === 'down' && move.index < count) return { index: move.index + 1, zone: move.zone }
  const zone = neighbour(grid, move.zone, direction)
  if (!zone) return undefined
  const target = notesOf(notes, zone).filter((note) => note.id !== move.id).length
  if (direction === 'up') return { index: target, zone }
  if (direction === 'down') return { index: 0, zone }
  return { index: Math.min(move.index, target), zone }
}
