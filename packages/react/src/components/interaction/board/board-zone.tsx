'use client'

import type { ComponentPropsWithoutRef, ForwardedRef, ReactNode } from 'react'
import { forwardRef, useEffect, useId } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { PlusIcon } from '../../../overlay/icons'
import { Button } from '../button'
import { useBoardContext } from './board-context'
import type { BoardNote } from './board-grid'
import { notesOf } from './board-grid'
import { BoardNoteEditor } from './board-note-editor'
import { BoardNoteItem } from './board-note'
import styles from './board.module.css'

export interface BoardZoneOwnProps {
  /** Extra content under the title of the zone, such as the question the zone answers. */
  children?: ReactNode
  /** The title of the zone. It also names the zone for screen readers when a note moves. */
  label: string
  /** The area of the grid the zone takes, one of the names in the `areas` of the Board. */
  name: string
}

export type BoardZoneProps = Omit<ComponentPropsWithoutRef<'section'>, keyof BoardZoneOwnProps> &
  BoardZoneOwnProps

/**
 * A region of the Board where notes live. Give it a `name` that matches a name of the `areas` of the Board.
 *
 * @since 1.6
 */
export const BoardZone = forwardRef<HTMLElement, BoardZoneProps>(
  (
    { children, className, label, name, style, ...rest }: BoardZoneProps,
    ref: ForwardedRef<HTMLElement>,
  ) => {
    const { addNote, editing, isStyled, labels, move, notes, registerZone } =
      useBoardContext('BoardZone')
    const titleId = useId()
    useEffect(() => registerZone(name, label), [label, name, registerZone])

    const inZone = notesOf(notes, name)
    const others = move ? inZone.filter((note) => note.id !== move.id) : inZone
    const placeholderAt = move?.zone === name ? Math.min(move.index, others.length) : -1
    const placeholder = (
      <li
        aria-hidden="true"
        className={joinClasses(isStyled && styles.placeholder)}
        data-loica-board-placeholder=""
        key={`placeholder-${placeholderAt}`}
        style={{ minHeight: move?.height }}
      />
    )
    const renderNote = (note: BoardNote): ReactNode =>
      editing?.id === note.id && !editing.isNew ? (
        <BoardNoteEditor isNew={false} key={note.id} note={note} />
      ) : (
        <BoardNoteItem key={note.id} note={note} />
      )
    const items: ReactNode[] = []
    let seen = 0
    inZone.forEach((note) => {
      if (move && note.id === move.id) {
        items.push(renderNote(note))
        return
      }
      if (seen === placeholderAt) items.push(placeholder)
      seen += 1
      items.push(renderNote(note))
    })
    if (placeholderAt >= 0 && placeholderAt >= seen) items.push(placeholder)
    const draft = editing?.isNew && editing.zone === name ? editing : null

    return (
      <section
        aria-labelledby={titleId}
        className={joinClasses(isStyled && styles.zone, className)}
        data-loica-board-zone={name}
        data-over={move?.zone === name ? '' : undefined}
        ref={ref}
        role="group"
        style={{ gridArea: name, ...style }}
        {...rest}
      >
        <div className={joinClasses(isStyled && styles.zoneHeader)} data-loica-board-zone-header="">
          <h3 className={joinClasses(isStyled && styles.zoneTitle)} id={titleId}>
            {label}
          </h3>
          <Button
            aria-label={labels.addNote(label)}
            data-loica-board-add=""
            data-zone={name}
            iconLeft={<PlusIcon />}
            onClick={() => addNote(name)}
            size="sm"
            variant="ghost"
          />
        </div>
        {children}
        <ul className={joinClasses(isStyled && styles.notes)} data-loica-board-notes="">
          {items}
          {draft && <BoardNoteEditor isNew note={{ id: draft.id, text: '', zone: name }} />}
        </ul>
      </section>
    )
  },
)

BoardZone.displayName = 'BoardZone'
