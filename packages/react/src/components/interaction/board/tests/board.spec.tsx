import { fireEvent, render, screen, within } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { LocaleProvider } from '../../../../locale'
import { Board, BoardZone, boardTemplates, type BoardNote, type BoardProps } from '..'

const notes: BoardNote[] = [
  { id: '1', text: 'Write the docs', zone: 'todo' },
  { id: '2', text: 'Fix the bug', zone: 'todo', color: 'warning' },
  { id: '3', text: 'Ship it', zone: 'doing' },
]

function Example({
  initial = notes,
  onValueChange,
  ...props
}: Readonly<Partial<BoardProps> & { initial?: BoardNote[] }>): React.ReactNode {
  const [value, setValue] = useState(initial)
  return (
    <Board
      aria-label="Tasks"
      createId={() => 'new'}
      onValueChange={(next) => {
        setValue(next)
        onValueChange?.(next)
      }}
      value={value}
      {...boardTemplates.kanban}
      {...props}
    />
  )
}

const noteEl = (text: string): HTMLElement =>
  screen.getByText(text).closest('[data-loica-board-note]') as HTMLElement
const handleEl = (text: string): HTMLElement =>
  noteEl(text).querySelector('[data-loica-board-handle]') as HTMLElement
const zoneNotes = (zone: string): string[] =>
  Array.from(
    screen.getByRole('group', { name: zone }).querySelectorAll('[data-loica-board-note-text]'),
  ).map((element) => element.textContent ?? '')
const status = (): string => screen.getByRole('status').textContent ?? ''

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Board component', () => {
  describe('structure', () => {
    it('builds the zones of a template and lays them out with grid-template-areas', () => {
      render(<Example />)
      expect(
        screen
          .getAllByRole('group')
          .filter((element) => element.hasAttribute('data-loica-board-zone'))
          .map((zone) => zone.getAttribute('data-loica-board-zone')),
      ).toEqual(['todo', 'doing', 'done'])
      const board = screen.getByRole('group', { name: 'Tasks' })
      expect(board.style.gridTemplateAreas).toBe('"todo doing done"')
      expect(screen.getByRole('group', { name: 'To do' }).style.gridArea).toBe('todo')
    })

    it('puts every note in its zone, in order', () => {
      render(<Example />)
      expect(zoneNotes('To do')).toEqual(['Write the docs', 'Fix the bug'])
      expect(zoneNotes('In progress')).toEqual(['Ship it'])
      expect(zoneNotes('Done')).toEqual([])
    })

    it('uses the parts it is given instead of building the zones', () => {
      render(
        <Board
          areas={['a b']}
          aria-label="Custom"
          defaultValue={[{ id: 'x', text: 'Hello', zone: 'b' }]}
        >
          <BoardZone label="First" name="a" />
          <BoardZone label="Second" name="b" />
        </Board>,
      )
      expect(zoneNotes('Second')).toEqual(['Hello'])
    })

    it('colors a note with a color of the theme', () => {
      render(<Example />)
      expect(noteEl('Fix the bug')).toHaveStyle('--board-note: var(--loica-color-warning-tint)')
    })

    it('forwards the ref and drops the Loica classes when unstyled', () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Board
          {...boardTemplates.kanban}
          aria-label="Mine"
          className="mine"
          defaultValue={notes}
          ref={ref}
          variant="unstyled"
        />,
      )
      expect(ref.current).toHaveClass('mine')
      expect(ref.current).not.toHaveClass('board')
      expect(noteEl('Ship it')).not.toHaveClass('note')
    })

    it('throws when a zone is used outside of a Board', () => {
      vi.spyOn(console, 'error').mockImplementation(() => undefined)
      expect(() => render(<BoardZone label="A" name="a" />)).toThrow(
        'BoardZone must be used within a <Board>',
      )
    })

    it('keeps its own notes when the app does not control them', async () => {
      const user = userEvent.setup()
      render(<Board {...boardTemplates.kanban} aria-label="Free" createId={() => 'n'} />)
      await user.click(screen.getByRole('button', { name: 'Add a note to To do' }))
      await user.type(screen.getByRole('textbox', { name: 'Write a note' }), 'Hi{Enter}')
      expect(zoneNotes('To do')).toEqual(['Hi'])
    })
  })

  describe('editing', () => {
    it('adds a note to a zone', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      await user.click(screen.getByRole('button', { name: 'Add a note to Done' }))
      await user.type(screen.getByRole('textbox', { name: 'Write a note' }), 'Celebrate{Enter}')
      expect(zoneNotes('Done')).toEqual(['Celebrate'])
      expect(onValueChange).toHaveBeenLastCalledWith([
        ...notes,
        { id: 'new', text: 'Celebrate', zone: 'done' },
      ])
      expect(handleEl('Celebrate')).toHaveFocus()
    })

    it('adds a note with a color', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      await user.click(screen.getByRole('button', { name: 'Add a note to Done' }))
      await user.type(screen.getByRole('textbox', { name: 'Write a note' }), 'Green')
      await user.click(screen.getByRole('button', { name: 'success' }))
      await user.click(screen.getByRole('button', { name: 'Save note' }))
      expect(onValueChange).toHaveBeenLastCalledWith([
        ...notes,
        { color: 'success', id: 'new', text: 'Green', zone: 'done' },
      ])
    })

    it('drops an empty new note and returns the focus to the add button', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      const add = screen.getByRole('button', { name: 'Add a note to Done' })
      await user.click(add)
      await user.keyboard('{Enter}')
      expect(onValueChange).not.toHaveBeenCalled()
      expect(add).toHaveFocus()
    })

    it('edits a note with the keyboard, and cancels with Escape', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      handleEl('Ship it').focus()
      await user.keyboard('{Enter}')
      await user.type(screen.getByRole('textbox', { name: 'Write a note' }), ' now{Escape}')
      expect(onValueChange).not.toHaveBeenCalled()
      expect(handleEl('Ship it')).toHaveFocus()
      await user.keyboard('{Enter}')
      await user.type(screen.getByRole('textbox', { name: 'Write a note' }), ' now{Enter}')
      expect(zoneNotes('In progress')).toEqual(['Ship it now'])
    })

    it('edits with the button and with a double click, and keeps the text of an emptied note', async () => {
      const user = userEvent.setup()
      render(<Example />)
      await user.click(within(noteEl('Ship it')).getByRole('button', { name: 'Edit note' }))
      await user.clear(screen.getByRole('textbox', { name: 'Write a note' }))
      await user.keyboard('{Enter}')
      expect(zoneNotes('In progress')).toEqual(['Ship it'])
      await user.dblClick(screen.getByText('Ship it'))
      expect(screen.getByRole('textbox', { name: 'Write a note' })).toHaveValue('Ship it')
    })

    it('saves when the focus leaves the note', async () => {
      const user = userEvent.setup()
      render(<Example />)
      await user.click(within(noteEl('Ship it')).getByRole('button', { name: 'Edit note' }))
      await user.type(screen.getByRole('textbox', { name: 'Write a note' }), '!')
      await user.click(document.body)
      expect(zoneNotes('In progress')).toEqual(['Ship it!'])
    })

    it('changes and clears the color of a note', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      await user.click(within(noteEl('Fix the bug')).getByRole('button', { name: 'Edit note' }))
      const warning = screen.getByRole('button', { name: 'warning' })
      expect(warning).toHaveAttribute('aria-pressed', 'true')
      await user.click(warning)
      await user.click(screen.getByRole('button', { name: 'Save note' }))
      expect(onValueChange).toHaveBeenLastCalledWith([
        notes[0],
        { id: '2', text: 'Fix the bug', zone: 'todo' },
        notes[2],
      ])
    })

    it('deletes a note with the button and with the Delete key', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      await user.click(within(noteEl('Ship it')).getByRole('button', { name: 'Edit note' }))
      await user.click(screen.getByRole('button', { name: 'Delete note' }))
      expect(zoneNotes('In progress')).toEqual([])
      expect(status()).toBe('Ship it deleted.')
      expect(screen.getByRole('button', { name: 'Add a note to In progress' })).toHaveFocus()
      handleEl('Fix the bug').focus()
      await user.keyboard('{Delete}')
      expect(zoneNotes('To do')).toEqual(['Write the docs'])
    })
  })

  describe('keyboard', () => {
    it('has no way to delete a note that is new', async () => {
      const user = userEvent.setup()
      render(<Example />)
      await user.click(screen.getByRole('button', { name: 'Add a note to Done' }))
      expect(screen.queryByRole('button', { name: 'Delete note' })).not.toBeInTheDocument()
    })

    it('picks a note up with Space, moves it with the arrows and drops it with Space', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      handleEl('Write the docs').focus()
      await user.keyboard(' ')
      expect(status()).toBe(
        'Picked up, position 1 of 2 in To do. Use the arrow keys to move it, Space to drop it and Escape to cancel.',
      )
      await user.keyboard('{ArrowDown}')
      expect(status()).toBe('To do, position 2 of 2.')
      await user.keyboard('{ArrowRight}')
      expect(status()).toBe('In progress, position 2 of 2.')
      await user.keyboard('{ArrowRight}')
      expect(status()).toBe('Done, position 1 of 1.')
      await user.keyboard('{ArrowLeft}{ArrowUp}')
      expect(status()).toBe('In progress, position 1 of 2.')
      expect(onValueChange).not.toHaveBeenCalled()
      await user.keyboard(' ')
      expect(status()).toBe('Dropped in In progress, position 1 of 2.')
      expect(zoneNotes('In progress')).toEqual(['Write the docs', 'Ship it'])
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(handleEl('Write the docs')).toHaveFocus()
    })

    it('shows where the note will land and puts it back with Escape', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      const { container } = render(<Example onValueChange={onValueChange} />)
      handleEl('Write the docs').focus()
      await user.keyboard(' {ArrowRight}')
      expect(container.querySelectorAll('[data-loica-board-placeholder]')).toHaveLength(1)
      expect(noteEl('Write the docs')).toHaveAttribute('data-lifted')
      await user.keyboard('{Escape}')
      expect(status()).toBe('Move cancelled. The note stays in To do.')
      expect(container.querySelector('[data-loica-board-placeholder]')).not.toBeInTheDocument()
      expect(onValueChange).not.toHaveBeenCalled()
      expect(zoneNotes('To do')).toEqual(['Write the docs', 'Fix the bug'])
    })

    it('does not call back when the note is dropped where it was', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      handleEl('Write the docs').focus()
      await user.keyboard('  ')
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('ignores other keys while a note is lifted, and moves the arrows the other way in RTL', async () => {
      const user = userEvent.setup()
      render(
        <div dir="rtl">
          <Example />
        </div>,
      )
      handleEl('Ship it').focus()
      await user.keyboard(' a')
      expect(status()).toContain('Picked up')
      await user.keyboard('{ArrowRight}')
      expect(status()).toBe('To do, position 1 of 3.')
    })

    it('drops the lift when the focus leaves the note', async () => {
      const user = userEvent.setup()
      render(<Example />)
      handleEl('Write the docs').focus()
      await user.keyboard(' ')
      await user.tab()
      expect(noteEl('Write the docs')).not.toHaveAttribute('data-lifted')
    })

    it('ignores the keys of a modifier and those of an inner control', async () => {
      const user = userEvent.setup()
      render(<Example />)
      handleEl('Ship it').focus()
      await user.keyboard('{Control>} {/Control}')
      expect(noteEl('Ship it')).not.toHaveAttribute('data-lifted')
      within(noteEl('Ship it')).getByRole('button', { name: 'Edit note' }).focus()
      await user.keyboard('{Delete}')
      expect(zoneNotes('In progress')).toEqual(['Ship it'])
    })

    it('moves between zones of a layout that spans cells', async () => {
      const user = userEvent.setup()
      render(
        <Board
          {...boardTemplates.swotAnalysis}
          aria-label="SWOT"
          defaultValue={[{ id: 's', text: 'Brand', zone: 'strengths' }]}
        />,
      )
      handleEl('Brand').focus()
      await user.keyboard(' {ArrowDown}')
      expect(status()).toBe('Opportunities, position 1 of 1.')
      await user.keyboard('{ArrowRight}')
      expect(status()).toBe('Threats, position 1 of 1.')
    })
  })

  describe('pointer', () => {
    const rect = (): DOMRect => ({ height: 40, left: 0, top: 0, width: 100 }) as DOMRect

    const pointer = (
      element: Element,
      type: 'pointerCancel' | 'pointerDown' | 'pointerMove' | 'pointerUp',
      init: Record<string, unknown>,
    ): void => {
      fireEvent[type](element, { button: 0, pointerId: 1, pointerType: 'mouse', ...init })
    }

    const arrange = (target: { zone: string; at: number } | undefined): void => {
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        return rect()
      })
      document.elementFromPoint = vi.fn((): Element =>
        target ? screen.getByRole('group', { name: target.zone }) : document.body,
      )
    }

    it('moves a note to another zone by dragging it', () => {
      const onValueChange = vi.fn()
      const { container } = render(<Example onValueChange={onValueChange} />)
      arrange({ at: 0, zone: 'In progress' })
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 10, clientY: 10 })
      pointer(card, 'pointerMove', { clientX: 12, clientY: 10 })
      expect(card).not.toHaveAttribute('data-dragging')
      pointer(card, 'pointerMove', { clientX: 200, clientY: 10 })
      expect(card).toHaveAttribute('data-dragging')
      expect(card).toHaveStyle({ left: '0px', top: '0px' })
      expect(container.querySelectorAll('[data-loica-board-placeholder]')).toHaveLength(1)
      expect(screen.getByRole('group', { name: 'In progress' })).toHaveAttribute('data-over')
      pointer(card, 'pointerUp', { clientX: 200, clientY: 10 })
      expect(zoneNotes('In progress')).toEqual(['Write the docs', 'Ship it'])
      expect(onValueChange).toHaveBeenCalledTimes(1)
    })

    describe('the area of the dragged card', () => {
      const place = (zone: string | undefined): void => {
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
          this: HTMLElement,
        ) {
          if (this.hasAttribute('data-loica-board')) {
            return { height: 300, left: 50, top: 20, width: 400 } as DOMRect
          }
          if (this.hasAttribute('data-loica-board-zone')) {
            return { height: 200, left: 60, top: 30, width: 150 } as DOMRect
          }
          return { height: 40, left: 60, top: 60, width: 130 } as DOMRect
        })
        document.elementFromPoint = vi.fn((): Element =>
          zone ? screen.getByRole('group', { name: zone }) : document.body,
        )
      }

      it('is the board when it goes to another zone', () => {
        render(<Example />)
        place('In progress')
        const card = noteEl('Write the docs')
        pointer(card, 'pointerDown', { clientX: 70, clientY: 70 })
        pointer(card, 'pointerMove', { clientX: 700, clientY: 900 })
        expect(card).toHaveStyle({ left: '320px', top: '280px' })
        pointer(card, 'pointerMove', { clientX: -300, clientY: -300 })
        expect(card).toHaveStyle({ left: '50px', top: '20px' })
        pointer(card, 'pointerUp', { clientX: -300, clientY: -300 })
      })

      it('is its own zone when it is reordered', () => {
        render(<Example />)
        place('To do')
        const card = noteEl('Write the docs')
        pointer(card, 'pointerDown', { clientX: 70, clientY: 70 })
        pointer(card, 'pointerMove', { clientX: 700, clientY: 900 })
        expect(card).toHaveStyle({ left: '80px', top: '190px' })
        pointer(card, 'pointerMove', { clientX: -300, clientY: -300 })
        expect(card).toHaveStyle({ left: '60px', top: '30px' })
        pointer(card, 'pointerUp', { clientX: -300, clientY: -300 })
      })

      it('stays the last zone while the pointer is between zones', () => {
        render(<Example />)
        place(undefined)
        const card = noteEl('Write the docs')
        pointer(card, 'pointerDown', { clientX: 70, clientY: 70 })
        pointer(card, 'pointerMove', { clientX: 700, clientY: 900 })
        expect(card).toHaveStyle({ left: '80px', top: '190px' })
        pointer(card, 'pointerUp', { clientX: 700, clientY: 900 })
      })
    })

    it('keeps the dragged card in the page while it moves up past the others of its zone', () => {
      render(<Example />)
      arrange({ at: 0, zone: 'To do' })
      const card = noteEl('Fix the bug')
      const item = card.parentElement as HTMLElement
      const observer = new MutationObserver(() => undefined)
      observer.observe(item.parentElement as HTMLElement, { childList: true })
      pointer(card, 'pointerDown', { clientX: 10, clientY: 60 })
      pointer(card, 'pointerMove', { clientX: 10, clientY: 70 })
      observer.takeRecords()
      pointer(card, 'pointerMove', { clientX: 10, clientY: 10 })
      const removed = observer.takeRecords().flatMap((record) => Array.from(record.removedNodes))
      observer.disconnect()
      expect(removed).not.toContain(item)
      pointer(card, 'pointerUp', { clientX: 10, clientY: 11 })
      expect(zoneNotes('To do')).toEqual(['Fix the bug', 'Write the docs'])
    })

    it('cancels the drag when the card loses the pointer, so the board is never stuck', () => {
      const onValueChange = vi.fn()
      const { container } = render(<Example onValueChange={onValueChange} />)
      arrange({ at: 0, zone: 'In progress' })
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 10, clientY: 10 })
      pointer(card, 'pointerMove', { clientX: 200, clientY: 10 })
      expect(card).toHaveAttribute('data-dragging')
      fireEvent.lostPointerCapture(card, { pointerId: 1 })
      expect(card).not.toHaveAttribute('data-dragging')
      expect(container.querySelectorAll('[data-loica-board-placeholder]')).toHaveLength(0)
      expect(onValueChange).not.toHaveBeenCalled()
      pointer(noteEl('Fix the bug'), 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(noteEl('Fix the bug'), 'pointerMove', { clientX: 100, clientY: 50 })
      expect(noteEl('Fix the bug')).toHaveAttribute('data-dragging')
    })

    it('keeps dragging when a touch hands its capture from the handle to the card', () => {
      render(<Example />)
      arrange({ at: 0, zone: 'In progress' })
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 10, clientY: 10 })
      pointer(card, 'pointerMove', { clientX: 200, clientY: 10 })
      fireEvent.lostPointerCapture(handleEl('Write the docs'), { pointerId: 1 })
      expect(card).toHaveAttribute('data-dragging')
      pointer(card, 'pointerUp', { clientX: 200, clientY: 10 })
      expect(zoneNotes('In progress')).toEqual(['Write the docs', 'Ship it'])
    })

    it('counts the notes above the pointer to find the position', () => {
      render(<Example />)
      arrange({ at: 1, zone: 'In progress' })
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      pointer(card, 'pointerUp', { clientX: 100, clientY: 50 })
      expect(zoneNotes('In progress')).toEqual(['Ship it', 'Write the docs'])
    })

    it('leaves the note where it was when the pointer is released outside of every zone', () => {
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      arrange(undefined)
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      pointer(card, 'pointerUp', { clientX: 100, clientY: 50 })
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('cancels the drag', () => {
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      arrange({ at: 0, zone: 'Done' })
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      pointer(card, 'pointerCancel', { clientX: 100, clientY: 50 })
      expect(onValueChange).not.toHaveBeenCalled()
      expect(card).not.toHaveAttribute('data-dragging')
    })

    it('does not drag from a button, with another button of the mouse, or by touch outside the handle', () => {
      render(<Example />)
      arrange({ at: 0, zone: 'Done' })
      const card = noteEl('Write the docs')
      pointer(
        within(noteEl('Write the docs')).getByRole('button', { name: 'Edit note' }),
        'pointerDown',
        {
          clientX: 0,
          clientY: 0,
        },
      )
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      pointer(card, 'pointerDown', { button: 2, clientX: 0, clientY: 0 })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      pointer(card, 'pointerDown', { clientX: 0, clientY: 0, pointerType: 'touch' })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      expect(card).not.toHaveAttribute('data-dragging')
    })

    it('drags by touch from the handle', () => {
      render(<Example />)
      arrange({ at: 0, zone: 'Done' })
      const card = noteEl('Write the docs')
      const handle = handleEl('Write the docs')
      pointer(handle, 'pointerDown', { clientX: 0, clientY: 0, pointerType: 'touch' })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50, pointerType: 'touch' })
      pointer(card, 'pointerUp', { clientX: 100, clientY: 50, pointerType: 'touch' })
      expect(zoneNotes('Done')).toEqual(['Write the docs'])
    })

    it('ignores the events of another pointer, and a press that never moves', () => {
      const onValueChange = vi.fn()
      render(<Example onValueChange={onValueChange} />)
      arrange({ at: 0, zone: 'Done' })
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50, pointerId: 2 })
      pointer(card, 'pointerUp', { clientX: 0, clientY: 0, pointerId: 2 })
      pointer(card, 'pointerUp', { clientX: 0, clientY: 0 })
      expect(onValueChange).not.toHaveBeenCalled()
      pointer(card, 'pointerUp', { clientX: 0, clientY: 0 })
    })

    it('does not start a drag while a note is lifted with the keyboard', async () => {
      const user = userEvent.setup()
      render(<Example />)
      arrange({ at: 0, zone: 'Done' })
      handleEl('Fix the bug').focus()
      await user.keyboard(' ')
      const other = noteEl('Write the docs')
      pointer(other, 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(other, 'pointerMove', { clientX: 100, clientY: 50 })
      expect(other).not.toHaveAttribute('data-dragging')
    })

    it('does not see the zones of another board', () => {
      render(
        <>
          <Example />
          <div data-loica-board-zone="done" data-testid="foreign" />
        </>,
      )
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect())
      document.elementFromPoint = vi.fn((): Element => screen.getByTestId('foreign'))
      const card = noteEl('Write the docs')
      pointer(card, 'pointerDown', { clientX: 0, clientY: 0 })
      pointer(card, 'pointerMove', { clientX: 100, clientY: 50 })
      const done = screen.getByRole('group', { name: 'Done' })
      expect(done.querySelector('[data-loica-board-placeholder]')).not.toBeInTheDocument()
    })
  })

  describe('texts', () => {
    it('takes its texts from the LocaleProvider', () => {
      render(
        <LocaleProvider messages={{ board: { editNote: 'Modifier' } }}>
          <Example />
        </LocaleProvider>,
      )
      expect(screen.getAllByRole('button', { name: 'Modifier' })).toHaveLength(3)
    })

    it('describes how to use a note', () => {
      render(<Example />)
      const description = document.getElementById(
        handleEl('Ship it').getAttribute('aria-describedby') ?? '',
      )
      expect(description).toHaveTextContent('Press Space to pick up the note')
    })

    it('names an empty note', () => {
      render(<Example initial={[{ id: 'e', text: '', zone: 'todo' }]} />)
      expect(screen.getByText('Empty note')).toBeInTheDocument()
    })
  })
})
