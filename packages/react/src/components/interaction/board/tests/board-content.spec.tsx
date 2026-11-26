import { fireEvent, render, screen, within } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { LinkProvider } from '../../../../link'
import { Board, boardTemplates, type BoardNote, type BoardProps } from '..'

const notes: BoardNote[] = [
  { id: '1', text: 'Read https://loica.dev/docs, then reply', zone: 'todo' },
  { id: '2', text: 'Write the docs', zone: 'todo' },
  { id: '3', text: 'Beware javascript:alert(1)', zone: 'doing' },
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

const handleOf = (name: string): HTMLElement => screen.getByRole('button', { name })
const cardOf = (element: HTMLElement): HTMLElement =>
  element.closest('[data-loica-board-note]') as HTMLElement

describe('Board notes with links and custom content', () => {
  describe('links', () => {
    it('turns the web addresses of a note into links that open in a new tab', () => {
      render(<Example />)
      const link = screen.getByRole('link', { name: 'https://loica.dev/docs' })
      expect(link).toHaveAttribute('href', 'https://loica.dev/docs')
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      expect(link.parentElement).toHaveTextContent('Read https://loica.dev/docs, then reply')
    })

    it('does not link an address with another scheme', () => {
      render(<Example />)
      expect(screen.getAllByRole('link')).toHaveLength(1)
      expect(screen.getByText('Beware javascript:alert(1)')).toBeInTheDocument()
    })

    it('uses a plain anchor for them even when the app has its own link component', () => {
      render(
        <LinkProvider
          component={({ children, ...props }: React.ComponentProps<'a'>) => (
            <a data-router="" {...props}>
              {children}
            </a>
          )}
        >
          <Example />
        </LinkProvider>,
      )
      expect(screen.getByRole('link')).not.toHaveAttribute('data-router')
    })

    it('does not start a drag from a link', () => {
      render(<Example />)
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
        height: 40,
        left: 0,
        top: 0,
        width: 100,
      } as DOMRect)
      const link = screen.getByRole('link')
      fireEvent.pointerDown(link, {
        button: 0,
        clientX: 0,
        clientY: 0,
        pointerId: 1,
        pointerType: 'mouse',
      })
      fireEvent.pointerMove(link, { clientX: 100, clientY: 50, pointerId: 1, pointerType: 'mouse' })
      expect(cardOf(link)).not.toHaveAttribute('data-dragging')
      vi.restoreAllMocks()
    })

    it('does not open the editor with a double click on a link, and does with one on the text', async () => {
      const user = userEvent.setup()
      render(<Example />)
      await user.dblClick(screen.getByRole('link'))
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
      await user.dblClick(screen.getByText('Write the docs'))
      expect(screen.getByRole('textbox', { name: 'Write a note' })).toHaveValue('Write the docs')
    })

    it('keeps the link out of the control that moves the note', () => {
      render(<Example />)
      const handle = handleOf('Move note: Read https://loica.dev/docs, then reply')
      expect(handle.tagName).toBe('BUTTON')
      expect(within(handle).queryByRole('link')).not.toBeInTheDocument()
      expect(handle).toHaveAttribute('data-loica-board-handle')
    })
  })

  describe('the handle', () => {
    it('is a button with the name of the note that the keyboard can reach', async () => {
      const user = userEvent.setup()
      render(<Example initial={[notes[1]]} />)
      await user.tab()
      await user.tab()
      expect(handleOf('Move note: Write the docs')).toHaveFocus()
    })

    it('names an empty note', () => {
      render(<Example initial={[{ id: 'e', text: '', zone: 'todo' }]} />)
      expect(handleOf('Move note: Empty note')).toBeInTheDocument()
    })

    it('takes its text from the LocaleProvider', async () => {
      const { LocaleProvider } = await import('../../../../locale')
      render(
        <LocaleProvider messages={{ board: { moveNote: (note: string) => `Mover: ${note}` } }}>
          <Example initial={[notes[1]]} />
        </LocaleProvider>,
      )
      expect(handleOf('Mover: Write the docs')).toBeInTheDocument()
    })
  })

  describe('renderNote', () => {
    it('shows what it returns instead of the text', () => {
      render(
        <Example
          initial={[notes[1]]}
          renderNote={(note) => <strong data-testid="custom">{note.text.toUpperCase()}</strong>}
        />,
      )
      expect(screen.getByTestId('custom')).toHaveTextContent('WRITE THE DOCS')
      expect(screen.queryByText('Write the docs')).not.toBeInTheDocument()
    })
  })

  describe('noteText', () => {
    const html: BoardNote[] = [{ id: 'h', text: '<p>Hello <b>there</b></p>', zone: 'todo' }]
    const strip = (note: BoardNote): string => note.text.replace(/<[^>]*>/g, '')

    it('gives the plain text for the name of the handle', () => {
      render(<Example initial={html} noteText={strip} renderNote={() => 'shown'} />)
      expect(handleOf('Move note: Hello there')).toBeInTheDocument()
    })

    it('decides when a note is empty', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(
        <Example
          noteText={strip}
          onValueChange={onValueChange}
          renderEditor={({ onSubmit, onValueChange: change }) => (
            <button
              onClick={() => {
                change('<p></p>')
                onSubmit()
              }}
              type="button"
            >
              empty
            </button>
          )}
        />,
      )
      await user.click(screen.getByRole('button', { name: 'Add a note to Done' }))
      await user.click(screen.getByRole('button', { name: 'empty' }))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('says the plain text when a note is deleted', async () => {
      const user = userEvent.setup()
      render(<Example initial={html} noteText={strip} renderNote={() => 'shown'} />)
      handleOf('Move note: Hello there').focus()
      await user.keyboard('{Delete}')
      expect(screen.getByRole('status')).toHaveTextContent('Hello there deleted.')
    })
  })

  describe('renderEditor', () => {
    const editor: BoardProps['renderEditor'] = ({
      label,
      onCancel,
      onSubmit,
      onValueChange,
      placeholder,
      value,
    }) => (
      <div>
        <input
          aria-label={label}
          data-testid="field"
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && event.ctrlKey && onSubmit()}
          placeholder={placeholder}
          value={value}
        />
        <button onClick={onCancel} type="button">
          give up
        </button>
      </div>
    )

    it('replaces the textarea with its field, with the note and the texts', async () => {
      const user = userEvent.setup()
      render(<Example initial={[notes[1]]} renderEditor={editor} />)
      await user.click(
        within(cardOf(handleOf('Move note: Write the docs'))).getByRole('button', {
          name: 'Edit note',
        }),
      )
      expect(screen.queryByRole('textbox', { name: 'Write a note' })?.tagName).not.toBe('TEXTAREA')
      expect(screen.getByTestId('field')).toHaveValue('Write the docs')
      expect(screen.getByTestId('field')).toHaveAttribute('placeholder', 'Write a note')
    })

    it('keeps the Enter of the field to itself and saves with onSubmit or the save button', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example initial={[notes[1]]} onValueChange={onValueChange} renderEditor={editor} />)
      await user.click(
        within(cardOf(handleOf('Move note: Write the docs'))).getByRole('button', {
          name: 'Edit note',
        }),
      )
      await user.type(screen.getByTestId('field'), ' now{Enter}')
      expect(onValueChange).not.toHaveBeenCalled()
      await user.keyboard('{Control>}{Enter}{/Control}')
      expect(onValueChange).toHaveBeenCalledWith([
        { id: '2', text: 'Write the docs now', zone: 'todo' },
      ])
    })

    it('saves with the button of the Board', async () => {
      const user = userEvent.setup()
      render(<Example initial={[notes[1]]} renderEditor={editor} />)
      await user.click(
        within(cardOf(handleOf('Move note: Write the docs'))).getByRole('button', {
          name: 'Edit note',
        }),
      )
      await user.type(screen.getByTestId('field'), '!')
      await user.click(screen.getByRole('button', { name: 'Save note' }))
      expect(screen.getByText('Write the docs!')).toBeInTheDocument()
    })

    it('cancels with onCancel and with Escape from the field', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Example initial={[notes[1]]} onValueChange={onValueChange} renderEditor={editor} />)
      const edit = (): HTMLElement =>
        within(cardOf(handleOf('Move note: Write the docs'))).getByRole('button', {
          name: 'Edit note',
        })
      await user.click(edit())
      await user.click(screen.getByRole('button', { name: 'give up' }))
      expect(screen.queryByTestId('field')).not.toBeInTheDocument()
      await user.click(edit())
      await user.type(screen.getByTestId('field'), 'x{Escape}')
      expect(screen.queryByTestId('field')).not.toBeInTheDocument()
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })
})
