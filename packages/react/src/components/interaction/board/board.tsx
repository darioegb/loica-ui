'use client'

import type { ComponentPropsWithoutRef, CSSProperties, ForwardedRef, ReactNode } from 'react'
import { forwardRef, useCallback, useId, useMemo, useRef } from 'react'
import { useLabels, useResolvedLocale } from '../../../locale/locale-provider'
import { joinClasses } from '../../../overlay/class-names'
import { createCountFormatter } from '../../../overlay/format-count'
import { useControllableState } from '../../../overlay/use-controllable-state'
import { visuallyHidden } from '../../../overlay/visually-hidden'
import type { ColorScheme, Size } from '../../../theme'
import {
  BoardContext,
  type BoardEditorProps,
  type BoardLabels,
  type BoardVariant,
} from './board-context'
import type { BoardNote } from './board-grid'
import { parseAreas } from './board-grid'
import type { BoardZoneDefinition } from './board-templates'
import { BoardZone } from './board-zone'
import { useBoard } from './use-board'
import styles from './board.module.css'

export interface BoardOwnProps {
  /**
   * The layout of the zones as the rows of a CSS `grid-template-areas`: each string is a row, and each word in it
   * the `name` of the zone that takes that cell, so a name that repeats is a zone that spans cells. A `.` is an
   * empty cell. Without it the zones go in a single row, in order.
   */
  areas?: readonly string[]
  /**
   * The colors a note can take, keys of the theme palette.
   *
   * @default ['warning', 'info', 'success', 'error', 'primary']
   */
  colors?: readonly ColorScheme[]
  /**
   * Makes the id of a new note.
   *
   * @default a random UUID
   */
  createId?: () => string
  /** The notes the Board starts with, when the app does not control them with `value`. */
  defaultValue?: readonly BoardNote[]
  /** Called with the whole list of notes when one is added, edited, moved or deleted. */
  onValueChange?: (value: BoardNote[]) => void
  /**
   * The width a column of the grid has at least. A Board with more columns than fit scrolls sideways.
   *
   * @default '11rem'
   */
  minColumnWidth?: string
  /**
   * Reads the plain text of a note, for the name that screen readers give it, the announcements and the check that a
   * note is not empty. Give it when the `text` of your notes is not plain text, as when it is HTML.
   *
   * @default the `text` of the note
   */
  noteText?: (note: BoardNote) => string
  /**
   * Replaces the field the user types a note in, to edit something richer than plain text. It gets the `value` and
   * reports the new one with `onValueChange`; the Board keeps the colors, the delete and save buttons, and the
   * `Escape` key. Your field handles its own `Enter`, and calls `onSubmit` to save. Move the focus to it when it mounts.
   */
  renderEditor?: (props: BoardEditorProps) => ReactNode
  /**
   * Replaces how the `text` of a note is shown, to show something richer than plain text. By default the text is shown
   * as it is, and the `http`, `https` and `mailto` addresses in it are links.
   */
  renderNote?: (note: BoardNote) => ReactNode
  /**
   * Size of the Board.
   *
   * @default 'md'
   */
  size?: Size
  /** The notes, owned by the app: it saves them and gives them back. Every note says which zone it is in. */
  value?: readonly BoardNote[]
  /**
   * Visual variant. `unstyled` drops the Loica classes and keeps the structure.
   *
   * @default 'solid'
   */
  variant?: BoardVariant
  /**
   * The zones to build when the Board gets no children, such as the ones of a template. With children, write the
   * `BoardZone` parts yourself.
   */
  zones?: readonly BoardZoneDefinition[]
}

export type BoardProps = Omit<ComponentPropsWithoutRef<'div'>, keyof BoardOwnProps> & BoardOwnProps

const DEFAULT_COLORS: readonly ColorScheme[] = ['warning', 'info', 'success', 'error', 'primary']

const randomId = (): string =>
  globalThis.crypto?.randomUUID?.() ??
  `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`

const createDefaultLabels = (locale: string): BoardLabels => {
  const number = createCountFormatter(locale)
  return {
    addNote: (zone) => `Add a note to ${zone}`,
    cancelled: (zone) => `Move cancelled. The note stays in ${zone}.`,
    colors: 'Color',
    deleteNote: 'Delete note',
    deleted: (note) => `${note} deleted.`,
    dropped: (zone, position, total) =>
      `Dropped in ${zone}, position ${number(position)} of ${number(total)}.`,
    editNote: 'Edit note',
    emptyNote: 'Empty note',
    instructions:
      'Press Space to pick up the note, Enter to edit it and Delete to remove it. While it is picked up, the arrow keys move it, Space drops it and Escape cancels.',
    moveNote: (note) => `Move note: ${note}`,
    moved: (zone, position, total) => `${zone}, position ${number(position)} of ${number(total)}.`,
    notePlaceholder: 'Write a note',
    pickedUp: (zone, position, total) =>
      `Picked up, position ${number(position)} of ${number(total)} in ${zone}. Use the arrow keys to move it, Space to drop it and Escape to cancel.`,
    saveNote: 'Save note',
  }
}

const gridStyle = (
  areas: readonly string[] | undefined,
  minColumnWidth: string,
  zoneCount: number,
): CSSProperties => {
  const grid = areas ? parseAreas(areas) : undefined
  const columns = grid?.columns ?? zoneCount
  return {
    '--board-column-width': minColumnWidth,
    gridTemplateAreas: areas?.map((row) => `"${row}"`).join(' '),
    gridTemplateColumns: `repeat(${Math.max(columns, 1)}, minmax(var(--board-column-width), 1fr))`,
  } as CSSProperties
}

/**
 * A board split in fixed zones where people stick notes, as the Business Model Canvas, a SWOT analysis or a Kanban.
 *
 * @since 1.6
 */
export const Board = forwardRef<HTMLDivElement, BoardProps>(
  (
    {
      areas,
      children,
      className,
      colors = DEFAULT_COLORS,
      createId = randomId,
      defaultValue = [],
      id,
      minColumnWidth = '11rem',
      noteText,
      onValueChange,
      renderEditor,
      renderNote,
      size = 'md',
      style,
      value,
      variant = 'solid',
      zones,
      ...rest
    }: BoardProps,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    const generatedId = useId()
    const baseId = id ?? generatedId
    const instructionsId = `${baseId}-instructions`
    const isStyled = variant !== 'unstyled'
    const locale = useResolvedLocale()
    const defaults = useMemo(() => createDefaultLabels(locale), [locale])
    const labels = useLabels('board', defaults)
    const rootRef = useRef<HTMLDivElement | null>(null)
    const [notes, setNotes] = useControllableState<readonly BoardNote[]>({
      defaultValue,
      onChange: onValueChange as ((next: readonly BoardNote[]) => void) | undefined,
      value,
    })
    const layout = areas ?? (zones && [zones.map((zone) => zone.name).join(' ')])
    const { announcement, api } = useBoard({
      areas: layout,
      createId,
      labels,
      noteText,
      notes,
      rootRef,
      setNotes,
    })
    const context = useMemo(
      () => ({
        ...api,
        baseId,
        colors,
        instructionsId,
        isStyled,
        labels,
        notes,
        renderEditor,
        renderNote,
        size,
      }),
      [
        api,
        baseId,
        colors,
        instructionsId,
        isStyled,
        labels,
        notes,
        renderEditor,
        renderNote,
        size,
      ],
    )
    const setRef = useCallback(
      (element: HTMLDivElement | null): void => {
        rootRef.current = element
        if (typeof ref === 'function') ref(element)
        else if (ref) ref.current = element
      },
      [ref],
    )
    const content: ReactNode =
      children ??
      zones?.map((zone) => <BoardZone key={zone.name} label={zone.label} name={zone.name} />)

    return (
      <BoardContext.Provider value={context}>
        <div
          className={joinClasses(isStyled && styles.board, isStyled && styles[size], className)}
          data-dragging={api.move?.mode === 'pointer' ? '' : undefined}
          data-loica-board=""
          id={baseId}
          ref={setRef}
          role="group"
          style={{ ...gridStyle(layout, minColumnWidth, zones?.length ?? 0), ...style }}
          {...rest}
        >
          {content}
          <span id={instructionsId} style={visuallyHidden}>
            {labels.instructions}
          </span>
          <div aria-live="polite" role="status" style={visuallyHidden}>
            {announcement}
          </div>
        </div>
      </BoardContext.Provider>
    )
  },
)

Board.displayName = 'Board'
