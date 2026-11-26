'use client'

import type { KeyboardEvent, RefObject } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ColorScheme } from '../../../theme'
import { logicalKey } from '../../../overlay/direction'
import type { BoardContextValue, BoardEditing, BoardLabels } from './board-context'
import type { BoardDirection, BoardGrid, BoardMove, BoardNote } from './board-grid'
import { notesOf, parseAreas, placeNote, singleRow, stepMove } from './board-grid'

interface UseBoardOptions {
  areas: readonly string[] | undefined
  createId: () => string
  labels: BoardLabels
  noteText: ((note: BoardNote) => string) | undefined
  notes: readonly BoardNote[]
  rootRef: RefObject<HTMLElement | null>
  setNotes: (notes: BoardNote[]) => void
}

type FocusRequest = { id: string; kind: 'add' | 'note' }

export type BoardApi = Omit<
  BoardContextValue,
  | 'baseId'
  | 'colors'
  | 'instructionsId'
  | 'isStyled'
  | 'labels'
  | 'notes'
  | 'renderEditor'
  | 'renderNote'
  | 'size'
>

const arrows: Record<string, BoardDirection> = {
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
}

const findByData = (
  root: HTMLElement,
  selector: string,
  key: string,
  value: string,
): HTMLElement | undefined =>
  Array.from(root.querySelectorAll<HTMLElement>(selector)).find(
    (element) => element.dataset[key] === value,
  )

export function useBoard({
  areas,
  createId,
  labels,
  noteText,
  notes,
  rootRef,
  setNotes,
}: UseBoardOptions): {
  announcement: string
  api: BoardApi
} {
  const [move, setMoveState] = useState<BoardMove | null>(null)
  const [editing, setEditing] = useState<BoardEditing | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const moveRef = useRef<BoardMove | null>(null)
  const zones = useRef(new Map<string, string>())
  const focusRequest = useRef<FocusRequest | null>(null)
  const latest = useRef({ editing, labels, noteText, notes })
  latest.current = { editing, labels, noteText, notes }

  const setMove = useCallback((next: BoardMove | null): void => {
    moveRef.current = next
    setMoveState(next)
  }, [])

  useEffect(() => {
    const request = focusRequest.current
    const root = rootRef.current
    if (!request || !root) return
    focusRequest.current = null
    const element =
      request.kind === 'add'
        ? findByData(root, '[data-loica-board-add]', 'zone', request.id)
        : findByData(root, '[data-loica-board-handle]', 'noteId', request.id)
    element?.focus()
  })

  const zoneLabel = useCallback((name: string): string => zones.current.get(name) ?? name, [])
  const noteLabel = useCallback((note: BoardNote): string => {
    const { labels: texts, noteText: read } = latest.current
    return (read ? read(note) : note.text).trim() || texts.emptyNote
  }, [])

  const registerZone = useCallback((name: string, label: string): (() => void) => {
    zones.current.set(name, label)
    return () => {
      zones.current.delete(name)
    }
  }, [])

  const grid = useCallback(
    (): BoardGrid => (areas ? parseAreas(areas) : singleRow([...zones.current.keys()])),
    [areas],
  )

  const startMove = useCallback<BoardContextValue['startMove']>(
    (id, mode, height) => {
      const { labels: texts, notes: current } = latest.current
      const note = current.find((candidate) => candidate.id === id)
      if (!note || moveRef.current) return
      const inZone = notesOf(current, note.zone)
      const index = inZone.findIndex((candidate) => candidate.id === id)
      setMove({ height, id, index, mode, zone: note.zone })
      if (mode === 'keyboard') {
        setAnnouncement(texts.pickedUp(zoneLabel(note.zone), index + 1, inZone.length))
      }
    },
    [setMove, zoneLabel],
  )

  const updateMove = useCallback<BoardContextValue['updateMove']>(
    (target) => {
      const current = moveRef.current
      if (!current || (current.zone === target.zone && current.index === target.index)) return
      setMove({ ...current, ...target })
      if (current.mode === 'keyboard') {
        const { labels: texts, notes: all } = latest.current
        const total = notesOf(all, target.zone).filter((note) => note.id !== current.id).length + 1
        setAnnouncement(texts.moved(zoneLabel(target.zone), target.index + 1, total))
      }
    },
    [setMove, zoneLabel],
  )

  const stepCurrent = useCallback<BoardContextValue['stepMove']>(
    (direction) => {
      const current = moveRef.current
      if (!current) return
      const next = stepMove(latest.current.notes, grid(), current, direction)
      if (next) updateMove(next)
    },
    [grid, updateMove],
  )

  const finishMove = useCallback(
    (commit: boolean): void => {
      const current = moveRef.current
      if (!current) return
      const { labels: texts, notes: all } = latest.current
      const note = all.find((candidate) => candidate.id === current.id)
      setMove(null)
      if (!note) return
      const next = commit ? placeNote(all, current.id, current.zone, current.index) : all
      const changed = next.some(
        (item, index) => item.id !== all[index]?.id || item.zone !== all[index]?.zone,
      )
      if (changed) setNotes([...next])
      if (current.mode !== 'keyboard') return
      focusRequest.current = { id: current.id, kind: 'note' }
      const total = notesOf(next, commit ? current.zone : note.zone).length
      setAnnouncement(
        commit
          ? texts.dropped(zoneLabel(current.zone), current.index + 1, total)
          : texts.cancelled(zoneLabel(note.zone)),
      )
    },
    [setMove, setNotes, zoneLabel],
  )

  const dropMove = useCallback((): void => finishMove(true), [finishMove])
  const cancelMove = useCallback((): void => finishMove(false), [finishMove])

  const targetAt = useCallback<BoardContextValue['targetAt']>(
    (x, y) => {
      const root = rootRef.current
      const zone = document
        .elementFromPoint?.(x, y)
        ?.closest<HTMLElement>('[data-loica-board-zone]')
      const name = zone?.dataset.loicaBoardZone
      if (!root || !zone || name === undefined || !root.contains(zone)) return undefined
      const cards = Array.from(
        zone.querySelectorAll<HTMLElement>('[data-loica-board-note]:not([data-dragging])'),
      )
      const index = cards.filter((card) => {
        const box = card.getBoundingClientRect()
        return box.top + box.height / 2 < y
      }).length
      return { index, zone: name }
    },
    [rootRef],
  )

  const addNote = useCallback(
    (zone: string): void => setEditing({ id: createId(), isNew: true, zone }),
    [createId],
  )

  const beginEdit = useCallback((id: string): void => {
    const note = latest.current.notes.find((candidate) => candidate.id === id)
    if (note) setEditing({ id, isNew: false, zone: note.zone })
  }, [])

  const cancelEdit = useCallback((): void => {
    const current = latest.current.editing
    if (!current) return
    setEditing(null)
    focusRequest.current = current.isNew
      ? { id: current.zone, kind: 'add' }
      : { id: current.id, kind: 'note' }
  }, [])

  const commitEdit = useCallback(
    (text: string, color: ColorScheme | undefined): void => {
      const current = latest.current.editing
      if (!current) return
      const value = text.trim()
      const { noteText: read } = latest.current
      const plain = read ? read({ id: current.id, text: value, zone: current.zone }) : value
      if (!plain.trim()) {
        cancelEdit()
        return
      }
      const { notes: all } = latest.current
      const fields = color ? { color, text: value } : { text: value }
      if (current.isNew) setNotes([...all, { id: current.id, zone: current.zone, ...fields }])
      else {
        setNotes(
          all.map((note) => {
            if (note.id !== current.id) return note
            const next = { ...note, ...fields }
            if (!color) delete next.color
            return next
          }),
        )
      }
      setEditing(null)
      focusRequest.current = { id: current.id, kind: 'note' }
    },
    [cancelEdit, setNotes],
  )

  const removeNote = useCallback(
    (id: string): void => {
      const { labels: texts, notes: all } = latest.current
      const note = all.find((candidate) => candidate.id === id)
      if (note) {
        setNotes(all.filter((candidate) => candidate.id !== id))
        setAnnouncement(texts.deleted(noteLabel(note)))
      }
      setEditing(null)
      focusRequest.current = { id: note?.zone ?? '', kind: 'add' }
    },
    [noteLabel, setNotes],
  )

  const onNoteKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>, note: BoardNote): void => {
      if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey)
        return
      const current = moveRef.current
      if (current?.id === note.id) {
        const direction = arrows[logicalKey(event.key, event.currentTarget)]
        if (direction) {
          event.preventDefault()
          stepCurrent(direction)
        } else if (event.key === ' ') {
          event.preventDefault()
          dropMove()
        } else if (event.key === 'Escape') {
          event.preventDefault()
          cancelMove()
        }
        return
      }
      if (current) return
      if (event.key === ' ') {
        event.preventDefault()
        startMove(note.id, 'keyboard', event.currentTarget.getBoundingClientRect().height)
      } else if (event.key === 'Enter' || event.key === 'F2') {
        event.preventDefault()
        beginEdit(note.id)
      } else if (event.key === 'Delete') {
        event.preventDefault()
        removeNote(note.id)
      }
    },
    [beginEdit, cancelMove, dropMove, removeNote, startMove, stepCurrent],
  )

  const api = useMemo<BoardApi>(
    () => ({
      addNote,
      beginEdit,
      cancelEdit,
      cancelMove,
      commitEdit,
      dropMove,
      editing,
      move,
      noteLabel,
      onNoteKeyDown,
      registerZone,
      removeNote,
      startMove,
      stepMove: stepCurrent,
      targetAt,
      updateMove,
    }),
    [
      addNote,
      beginEdit,
      cancelEdit,
      cancelMove,
      commitEdit,
      dropMove,
      editing,
      move,
      noteLabel,
      onNoteKeyDown,
      registerZone,
      removeNote,
      startMove,
      stepCurrent,
      targetAt,
      updateMove,
    ],
  )

  return { announcement, api }
}
