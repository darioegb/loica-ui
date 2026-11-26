'use client'

import type { KeyboardEvent, ReactNode } from 'react'
import { createContext, useContext } from 'react'
import type { ColorScheme, Size } from '../../../theme'
import type { BoardDirection, BoardMove, BoardNote } from './board-grid'

export type BoardVariant = 'solid' | 'unstyled'

export interface BoardLabels {
  addNote: (zone: string) => string
  cancelled: (zone: string) => string
  colors: string
  deleteNote: string
  deleted: (note: string) => string
  dropped: (zone: string, position: number, total: number) => string
  editNote: string
  emptyNote: string
  instructions: string
  moveNote: (note: string) => string
  moved: (zone: string, position: number, total: number) => string
  notePlaceholder: string
  saveNote: string
  pickedUp: (zone: string, position: number, total: number) => string
}

export interface BoardEditorProps {
  /** Whether the note is new: it is not in the list until it is saved. */
  isNew: boolean
  /** The accessible name for the field. */
  label: string
  /** The note being edited. For a new note `text` is empty. */
  note: BoardNote
  /** Cancels the edit. The Board also does it when the user presses `Escape` anywhere in the editor. */
  onCancel: () => void
  /** Saves the note with the current `value`. */
  onSubmit: () => void
  /** Reports the new text of the note. */
  onValueChange: (value: string) => void
  /** The text to show while the field is empty. */
  placeholder: string
  /** The text of the note being edited. */
  value: string
}

export interface BoardEditing {
  id: string
  isNew: boolean
  zone: string
}

export interface BoardContextValue {
  addNote: (zone: string) => void
  baseId: string
  beginEdit: (id: string) => void
  cancelEdit: () => void
  cancelMove: () => void
  colors: readonly ColorScheme[]
  commitEdit: (text: string, color: ColorScheme | undefined) => void
  dropMove: () => void
  editing: BoardEditing | null
  instructionsId: string
  isStyled: boolean
  labels: BoardLabels
  move: BoardMove | null
  notes: readonly BoardNote[]
  noteLabel: (note: BoardNote) => string
  registerZone: (name: string, label: string) => () => void
  renderEditor: ((props: BoardEditorProps) => ReactNode) | undefined
  renderNote: ((note: BoardNote) => ReactNode) | undefined
  removeNote: (id: string) => void
  size: Size
  startMove: (id: string, mode: BoardMove['mode'], height: number) => void
  stepMove: (direction: BoardDirection) => void
  targetAt: (x: number, y: number) => Pick<BoardMove, 'index' | 'zone'> | undefined
  updateMove: (target: Pick<BoardMove, 'index' | 'zone'>) => void
  onNoteKeyDown: (event: KeyboardEvent<HTMLElement>, note: BoardNote) => void
}

export const BoardContext = createContext<BoardContextValue | undefined>(undefined)

export function useBoardContext(part: string): BoardContextValue {
  const context = useContext(BoardContext)
  if (!context) throw new Error(`${part} must be used within a <Board>`)
  return context
}
