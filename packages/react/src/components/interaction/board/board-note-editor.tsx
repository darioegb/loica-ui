'use client'

import type { FocusEvent, KeyboardEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { CheckIcon, TrashIcon } from '../../../overlay/icons'
import type { ColorScheme } from '../../../theme'
import { schemeVar } from '../../../theme'
import { Button } from '../button'
import { Textarea } from '../../form/textarea'
import { useBoardContext } from './board-context'
import type { BoardNote } from './board-grid'
import styles from './board.module.css'

interface BoardNoteEditorProps {
  isNew: boolean
  note: BoardNote
}

export function BoardNoteEditor({ isNew, note }: Readonly<BoardNoteEditorProps>): React.ReactNode {
  const { cancelEdit, colors, commitEdit, isStyled, labels, removeNote, renderEditor } =
    useBoardContext('BoardNoteEditor')
  const [text, setText] = useState(note.text)
  const [color, setColor] = useState<ColorScheme | undefined>(note.color)
  const done = useRef(false)
  const field = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const element = field.current
    element?.focus()
    element?.setSelectionRange(element.value.length, element.value.length)
  }, [])

  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    finish(true)
  }

  const finish = (save: boolean): void => {
    if (done.current) return
    done.current = true
    if (save) commitEdit(text, color)
    else cancelEdit()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    finish(false)
  }

  const onBlur = (event: FocusEvent<HTMLElement>): void => {
    if (!event.currentTarget.contains(event.relatedTarget)) finish(true)
  }

  return (
    <li className={joinClasses(isStyled && styles.item)}>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Escape cancels from any control of the editor */}
      <div
        aria-label={labels.editNote}
        className={joinClasses(isStyled && styles.editor)}
        data-loica-board-editor=""
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        role="group"
      >
        {renderEditor ? (
          renderEditor({
            isNew,
            label: labels.notePlaceholder,
            note,
            onCancel: () => finish(false),
            onSubmit: () => finish(true),
            onValueChange: setText,
            placeholder: labels.notePlaceholder,
            value: text,
          })
        ) : (
          <Textarea
            aria-label={labels.notePlaceholder}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={submitOnEnter}
            placeholder={labels.notePlaceholder}
            ref={field}
            resize="none"
            rows={3}
            size="sm"
            value={text}
            variant={isStyled ? 'outline' : 'unstyled'}
          />
        )}
        <div className={joinClasses(isStyled && styles.editorTools)}>
          <div
            aria-label={labels.colors}
            role="group"
            className={joinClasses(isStyled && styles.swatches)}
          >
            {colors.map((scheme) => (
              <button
                aria-label={scheme}
                aria-pressed={color === scheme}
                className={joinClasses(isStyled && styles.swatch)}
                data-loica-board-swatch={scheme}
                key={scheme}
                onClick={() => setColor(color === scheme ? undefined : scheme)}
                style={
                  { '--board-swatch': schemeVar(scheme, 'tint-strong') } as React.CSSProperties
                }
                type="button"
              />
            ))}
          </div>
          <div
            className={joinClasses(isStyled && styles.actions)}
            data-loica-board-editor-actions=""
          >
            {!isNew && (
              <Button
                aria-label={labels.deleteNote}
                iconLeft={<TrashIcon />}
                onClick={() => {
                  done.current = true
                  removeNote(note.id)
                }}
                size="sm"
                variant="ghost"
              />
            )}
            <Button
              aria-label={labels.saveNote}
              colorScheme="primary"
              iconLeft={<CheckIcon />}
              onClick={() => finish(true)}
              size="sm"
              variant="ghost"
            />
          </div>
        </div>
      </div>
    </li>
  )
}
