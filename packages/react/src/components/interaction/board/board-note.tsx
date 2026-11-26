'use client'

import type { CSSProperties, PointerEvent } from 'react'
import { useRef, useState } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { GripIcon, PencilIcon } from '../../../overlay/icons'
import { schemeVar } from '../../../theme'
import { Button } from '../button'
import { useBoardContext } from './board-context'
import { BoardLinkedText } from './board-linkify'
import type { BoardNote as BoardNoteData } from './board-grid'
import styles from './board.module.css'

const DRAG_THRESHOLD = 4

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(value, Math.max(min, max)))

interface Press {
  height: number
  left: number
  offsetX: number
  offsetY: number
  pointerId: number
  started: boolean
  top: number
  width: number
  x: number
  y: number
}

interface Floating {
  left: number
  top: number
  width: number
}

interface BoardNoteItemProps {
  note: BoardNoteData
}

export function BoardNoteItem({ note }: Readonly<BoardNoteItemProps>): React.ReactNode {
  const {
    beginEdit,
    cancelMove,
    dropMove,
    instructionsId,
    isStyled,
    labels,
    move,
    noteLabel,
    onNoteKeyDown,
    renderNote,
    startMove,
    targetAt,
    updateMove,
  } = useBoardContext('BoardNoteItem')
  const press = useRef<Press | null>(null)
  const [floating, setFloating] = useState<Floating | null>(null)
  const lifted = move?.id === note.id ? move : null
  const isDragging = lifted?.mode === 'pointer'

  const onPointerDown = (event: PointerEvent<HTMLElement>): void => {
    if (event.button !== 0 || move) return
    const target = event.target as HTMLElement
    const onHandle = target.closest('[data-loica-board-handle]') !== null
    if (!onHandle && target.closest('a, button, input, select, textarea')) return
    if (event.pointerType === 'touch' && !onHandle) return
    const box = event.currentTarget.getBoundingClientRect()
    press.current = {
      height: box.height,
      left: box.left,
      offsetX: event.clientX - box.left,
      offsetY: event.clientY - box.top,
      pointerId: event.pointerId,
      started: false,
      top: box.top,
      width: box.width,
      x: event.clientX,
      y: event.clientY,
    }
  }

  const onPointerMove = (event: PointerEvent<HTMLElement>): void => {
    const current = press.current
    if (!current || event.pointerId !== current.pointerId) return
    if (!current.started) {
      const distance = Math.hypot(event.clientX - current.x, event.clientY - current.y)
      if (distance < DRAG_THRESHOLD) return
      current.started = true
      event.currentTarget.setPointerCapture?.(event.pointerId)
      startMove(note.id, 'pointer', current.height)
    }
    const target = targetAt(event.clientX, event.clientY)
    const reordering = (target?.zone ?? move?.zone ?? note.zone) === note.zone
    const area = event.currentTarget
      .closest(reordering ? '[data-loica-board-zone]' : '[data-loica-board]')
      ?.getBoundingClientRect()
    setFloating({
      left: area
        ? clamp(event.clientX - current.offsetX, area.left, area.left + area.width - current.width)
        : event.clientX - current.offsetX,
      top: area
        ? clamp(event.clientY - current.offsetY, area.top, area.top + area.height - current.height)
        : event.clientY - current.offsetY,
      width: current.width,
    })
    if (target) updateMove(target)
  }

  const end =
    (commit: boolean) =>
    (event: PointerEvent<HTMLElement>): void => {
      const current = press.current
      if (!current || event.pointerId !== current.pointerId) return
      press.current = null
      if (!current.started) return
      event.currentTarget.releasePointerCapture?.(event.pointerId)
      setFloating(null)
      if (commit) dropMove()
      else cancelMove()
    }

  const colorStyle = note.color
    ? ({
        '--board-note': schemeVar(note.color, 'tint'),
        '--board-note-border': schemeVar(note.color, 'tint-strong'),
        '--board-note-text': schemeVar(note.color, 'tint-text'),
      } as CSSProperties)
    : undefined
  const floatingStyle: CSSProperties | undefined =
    isDragging && floating
      ? { left: floating.left, top: floating.top, width: floating.width }
      : undefined

  return (
    <li
      className={joinClasses(isStyled && styles.item)}
      data-dragging={isDragging ? '' : undefined}
      data-loica-board-item=""
    >
      <div
        className={joinClasses(isStyled && styles.note)}
        data-color={note.color}
        data-dragging={isDragging ? '' : undefined}
        data-lifted={lifted ? '' : undefined}
        data-loica-board-note=""
        onLostPointerCapture={(event) => {
          if (event.target !== event.currentTarget) return
          setFloating(null)
          if (!press.current?.started) return
          press.current = null
          cancelMove()
        }}
        onPointerCancel={end(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={end(true)}
        style={{ ...colorStyle, ...floatingStyle }}
      >
        <button
          aria-describedby={instructionsId}
          aria-label={labels.moveNote(noteLabel(note))}
          className={joinClasses(isStyled && styles.handle)}
          data-dragging={isDragging ? '' : undefined}
          data-lifted={lifted ? '' : undefined}
          data-loica-board-handle=""
          data-note-id={note.id}
          onBlur={() => {
            if (lifted?.mode === 'keyboard') cancelMove()
          }}
          onKeyDown={(event) => onNoteKeyDown(event, note)}
          type="button"
        >
          <GripIcon />
        </button>
        <div
          className={joinClasses(isStyled && styles.text)}
          data-loica-board-note-text=""
          onDoubleClick={(event) => {
            if (!(event.target as HTMLElement).closest('a')) beginEdit(note.id)
          }}
        >
          {renderNote ? renderNote(note) : <BoardLinkedText text={note.text || labels.emptyNote} />}
        </div>
        <Button
          aria-label={labels.editNote}
          iconLeft={<PencilIcon />}
          onClick={() => beginEdit(note.id)}
          size="sm"
          variant="ghost"
        />
      </div>
    </li>
  )
}
