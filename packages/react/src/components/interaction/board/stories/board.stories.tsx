import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useRef, useState } from 'react'
import {
  RichTextEditor,
  RichTextEditorContent,
  RichTextEditorGroup,
  RichTextEditorTool,
  RichTextEditorToolbar,
} from '../../../form/richtexteditor'
import { Board, BoardZone, boardTemplates, type BoardEditorProps, type BoardNote } from '..'

const kanbanNotes: BoardNote[] = [
  { id: 'k1', text: 'Write the guide', zone: 'todo' },
  { color: 'warning', id: 'k2', text: 'Fix the focus ring', zone: 'todo' },
  { color: 'info', id: 'k3', text: 'Review the pull request', zone: 'doing' },
  { color: 'success', id: 'k4', text: 'Publish 1.6', zone: 'done' },
]

const richNotes: BoardNote[] = [
  {
    color: 'info',
    id: 'r1',
    text: '<p>Read the <a href="https://darioegb.github.io/loica-ui/">docs</a> first</p>',
    zone: 'todo',
  },
  { id: 'r2', text: '<p>Ask <strong>everyone</strong> for feedback</p>', zone: 'doing' },
  { color: 'success', id: 'r3', text: '<p>Ship <em>the board</em></p>', zone: 'done' },
]

const compact = { '--richtexteditor-min-height': '3em' } as React.CSSProperties

const stripTags = (note: BoardNote): string => note.text.replace(/<[^>]*>/g, '')

function HtmlEditor({
  label,
  onValueChange,
  placeholder,
  value,
}: Readonly<BoardEditorProps>): React.ReactNode {
  const field = useRef<HTMLDivElement>(null)
  useEffect(() => {
    field.current?.focus()
  }, [])

  return (
    <RichTextEditor onValueChange={onValueChange} size="sm" style={compact} value={value}>
      <RichTextEditorToolbar>
        <RichTextEditorGroup>
          <RichTextEditorTool name="bold" />
          <RichTextEditorTool name="italic" />
          <RichTextEditorTool name="link" />
        </RichTextEditorGroup>
      </RichTextEditorToolbar>
      <RichTextEditorContent aria-label={label} placeholder={placeholder} ref={field} />
    </RichTextEditor>
  )
}

const canvasNotes: BoardNote[] = [
  { color: 'info', id: 'c1', text: 'Design agencies', zone: 'partners' },
  { id: 'c2', text: 'Build the components', zone: 'activities' },
  { id: 'c3', text: 'Open source community', zone: 'resources' },
  { color: 'warning', id: 'c4', text: 'Components that fit any app', zone: 'propositions' },
  { id: 'c5', text: 'Docs and examples', zone: 'relationships' },
  { id: 'c6', text: 'npm', zone: 'channels' },
  { color: 'success', id: 'c7', text: 'Teams that build products', zone: 'segments' },
  { id: 'c8', text: 'Maintenance time', zone: 'costs' },
  { id: 'c9', text: 'Sponsors', zone: 'revenue' },
]

const everyColor: BoardNote[] = ['warning', 'info', 'success', 'error', 'primary', 'secondary'].map(
  (color) => ({ color, id: color, text: color, zone: 'colors' }) as BoardNote,
)

/**
 * A board split in fixed zones where people stick notes, as the Business Model Canvas, a SWOT analysis or a Kanban.
 * Use it for the methods where people lay out ideas in zones together; for a list that only reorders, a `Table` or a
 * `List` is simpler.
 *
 * The zones are laid out with `grid-template-areas`, and the templates of `boardTemplates` give the `areas` and the
 * `zones` of the common methods: `businessModelCanvas`, `leanCanvas`, `empathyMap`, `swotAnalysis` and `kanban`.
 * The **app owns the notes**: pass them in `value` and save what comes back in `onValueChange`, which gets the whole list
 * each time a note is added, edited, colored, moved or deleted. A note says which zone it is in with its `zone`, and the
 * order of the list is the order of the notes in each zone.
 *
 * ### Working with the notes
 *
 * - **With the pointer**, on touch too: drag a note by its body (by its grip on a touch screen, so the page still
 *   scrolls) and drop it in a zone. A dashed box shows where it will land.
 * - **With the keyboard**: <kbd>Tab</kbd> to the grip of a note, a button named after it. <kbd>Space</kbd> picks the
 *   note up, <kbd>↑</kbd> and <kbd>↓</kbd> move it in the zone and into the one above or below at the ends,
 *   <kbd>←</kbd> and <kbd>→</kbd> into the next zone (they follow the direction of the text), <kbd>Space</kbd> drops it
 *   and <kbd>Escape</kbd> puts it back. Every step is announced to screen readers.
 * - **Edit**: <kbd>Enter</kbd> or <kbd>F2</kbd> on the grip, the pencil or a double click. <kbd>Enter</kbd> saves,
 *   <kbd>Shift</kbd> + <kbd>Enter</kbd> adds a line and <kbd>Escape</kbd> cancels. <kbd>Delete</kbd> on the grip removes
 *   the note. The plus of a zone adds one.
 *
 * ### Links and richer notes
 *
 * A note is a plain text, and the `http`, `https` and `mailto` addresses in it are links that open in a new tab (any
 * other scheme, such as `javascript:`, stays text). To show or edit something richer, as HTML, give the Board a
 * `renderNote` for what a note shows and a `renderEditor` for the field the user types in, and a `noteText` that reads
 * the plain text for screen readers. The Board keeps the layout, the colors, the drag and the keyboard, and takes no
 * part in what the `text` holds, so it never writes it as HTML. Images are not part of a note: draw them in
 * `renderNote` if you need them.
 *
 * ### Parts
 *
 * Given `zones`, the Board builds a `BoardZone` for each. To write the structure yourself, give it `BoardZone` children
 * (each with a `name` of the `areas`) and put what you want in the zone, such as the question it answers.
 */
export default {
  title: 'Components/Board',
  component: Board,
  tags: ['autodocs'],
  parameters: {
    docs: {
      importNames: ['Board', 'BoardZone', 'boardTemplates'],
      toc: {
        title: 'On this page',
        disable: false,
      },
    },
    layout: 'padded',
  },
  argTypes: {
    areas: { control: false },
    children: { control: false },
    colors: { control: false },
    createId: { control: false },
    defaultValue: { control: false },
    minColumnWidth: { control: 'text' },
    onValueChange: { control: false },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    value: { control: false },
    variant: { control: 'radio', options: ['solid', 'unstyled'] },
    zones: { control: false },
  },
  args: {
    ...boardTemplates.kanban,
    'aria-label': 'Tasks',
    defaultValue: kanbanNotes,
  },
} satisfies Meta<typeof Board>

type Story = StoryObj<typeof Board>

/**
 * A Kanban: the same board with columns. Drag a note to another column, or pick it up with <kbd>Space</kbd>.
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board
  {...boardTemplates.kanban}
  aria-label="Tasks"
  defaultValue={[
    { id: '1', text: 'Write the guide', zone: 'todo' },
    { id: '2', text: 'Review the pull request', zone: 'doing' },
  ]}
/>`,
      },
    },
  },
}

/**
 * Use the **variant** prop to pick how the Board looks. `unstyled` keeps the layout, the drag and the keyboard, and
 * drops every Loica class so you can style it yourself.
 */
export const Variants: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board {...boardTemplates.kanban} aria-label="Tasks" variant="solid" defaultValue={notes} />
<Board {...boardTemplates.kanban} aria-label="Tasks" variant="unstyled" defaultValue={notes} />`,
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Board {...args} aria-label="Solid" variant="solid" />
      <Board {...args} aria-label="Unstyled" variant="unstyled" />
    </div>
  ),
}

/**
 * Use the **size** prop to change the size of the text.
 */
export const Sizes: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board {...boardTemplates.kanban} aria-label="Tasks" size="sm" />
<Board {...boardTemplates.kanban} aria-label="Tasks" size="md" />
<Board {...boardTemplates.kanban} aria-label="Tasks" size="lg" />`,
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Board {...args} aria-label="Small" size="sm" />
      <Board {...args} aria-label="Medium" size="md" />
      <Board {...args} aria-label="Large" size="lg" />
    </div>
  ),
}

/**
 * A note takes any color of the theme with its `color`, and the `colors` prop says which ones the editor offers. A note
 * with no color is plain.
 */
export const Colors: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board
  aria-label="Colors"
  areas={['colors']}
  defaultValue={[
    { color: 'warning', id: '1', text: 'warning', zone: 'colors' },
    { color: 'success', id: '2', text: 'success', zone: 'colors' },
  ]}
  zones={[{ label: 'Colors', name: 'colors' }]}
/>`,
      },
    },
  },
  render: () => (
    <Board
      aria-label="Colors"
      areas={['colors']}
      colors={['warning', 'info', 'success', 'error', 'primary', 'secondary']}
      defaultValue={everyColor}
      zones={[{ label: 'Colors', name: 'colors' }]}
    />
  ),
}

/**
 * The Business Model Canvas: nine zones, some of them spanning rows and columns, from `boardTemplates.businessModelCanvas`.
 * The board scrolls sideways when the columns do not fit.
 */
export const BusinessModelCanvas: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board
  {...boardTemplates.businessModelCanvas}
  aria-label="Business Model Canvas"
  defaultValue={[{ id: '1', text: 'Design agencies', zone: 'partners' }]}
  minColumnWidth="6.5rem"
/>`,
      },
    },
  },
  render: () => (
    <Board
      {...boardTemplates.businessModelCanvas}
      aria-label="Business Model Canvas"
      defaultValue={canvasNotes}
      minColumnWidth="6.5rem"
    />
  ),
}

/**
 * The other templates: `leanCanvas`, `empathyMap` and `swotAnalysis`. The labels of a template are plain English, so
 * to translate them map over `zones` and replace the `label` of each.
 */
export const Templates: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board {...boardTemplates.swotAnalysis} aria-label="SWOT analysis" />
<Board {...boardTemplates.empathyMap} aria-label="Empathy map" />
<Board {...boardTemplates.leanCanvas} aria-label="Lean Canvas" minColumnWidth="6.5rem" />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <Board
        {...boardTemplates.swotAnalysis}
        aria-label="SWOT analysis"
        defaultValue={[
          { color: 'success', id: 's1', text: 'Small and fast', zone: 'strengths' },
          { color: 'error', id: 's2', text: 'Young brand', zone: 'weaknesses' },
        ]}
      />
      <Board
        {...boardTemplates.empathyMap}
        aria-label="Empathy map"
        defaultValue={[{ id: 'e1', text: '"I need it in my own language"', zone: 'says' }]}
      />
      <Board {...boardTemplates.leanCanvas} aria-label="Lean Canvas" minColumnWidth="6.5rem" />
    </div>
  ),
}

/**
 * The app controls the notes and saves them: `value` has them and `onValueChange` gives back the whole list. The board
 * calls it once per change, when a note is dropped and not while it is dragged, so it is a good moment to save.
 */
export const Controlled: Story = {
  parameters: {
    docs: {
      source: {
        code: `const [notes, setNotes] = useState<BoardNote[]>([{ id: '1', text: 'Write the guide', zone: 'todo' }])

<Board
  {...boardTemplates.kanban}
  aria-label="Tasks"
  onValueChange={setNotes}
  value={notes}
/>
<pre>{JSON.stringify(notes, null, 2)}</pre>`,
      },
    },
  },
  render: function Render() {
    const [notes, setNotes] = useState<BoardNote[]>(kanbanNotes)
    return (
      <div className="flex flex-col gap-4">
        <Board
          {...boardTemplates.kanban}
          aria-label="Tasks"
          onValueChange={setNotes}
          value={notes}
        />
        <pre
          aria-label="The notes the app saves"
          className="max-h-48 overflow-auto rounded-lg border border-border bg-surface-muted p-3 text-xs text-foreground"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a box that scrolls has to take the focus to scroll with the keyboard
          tabIndex={0}
        >
          {JSON.stringify(notes, null, 2)}
        </pre>
      </div>
    )
  },
}

/**
 * The addresses in a note are links, so a note can carry the reference it is about. Only `http`, `https` and `mailto`
 * addresses count: `javascript:alert(1)` below stays text. A link is a normal tab stop and a click on it does not
 * start a drag, while the rest of the note still does.
 */
export const Links: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board
  {...boardTemplates.kanban}
  aria-label="Tasks"
  defaultValue={[
    { id: '1', text: 'Read https://darioegb.github.io/loica-ui/ before Friday.', zone: 'todo' },
    { id: '2', text: 'Mail the team: mailto:team@example.com', zone: 'doing' },
    { id: '3', text: 'Not a link: javascript:alert(1)', zone: 'done' },
  ]}
/>`,
      },
    },
  },
  render: () => (
    <Board
      {...boardTemplates.kanban}
      aria-label="Tasks"
      defaultValue={[
        {
          id: 'l1',
          text: 'Read https://darioegb.github.io/loica-ui/ before Friday.',
          zone: 'todo',
        },
        { id: 'l2', text: 'Mail the team: mailto:team@example.com', zone: 'doing' },
        { id: 'l3', text: 'Not a link: javascript:alert(1)', zone: 'done' },
      ]}
    />
  ),
}

/**
 * Notes that hold HTML, edited with the `RichTextEditor`. The Board knows nothing about it: `renderNote` shows each note
 * with a read-only editor, which builds what it shows from its own model instead of writing the HTML into the page,
 * `renderEditor` puts an editor with three tools in place of the textarea, and `noteText` gives the plain text that
 * screen readers hear. Your field handles its own <kbd>Enter</kbd> and the Board saves with its button. The columns are
 * wider so the toolbar fits.
 */
export const RichText: Story = {
  parameters: {
    docs: {
      source: {
        code: `const compact = { '--richtexteditor-min-height': '3em' } as React.CSSProperties

function HtmlEditor({ label, onValueChange, placeholder, value }: BoardEditorProps) {
  const field = useRef<HTMLDivElement>(null)
  useEffect(() => {
    field.current?.focus()
  }, [])

  return (
    <RichTextEditor onValueChange={onValueChange} size="sm" style={compact} value={value}>
      <RichTextEditorToolbar>
        <RichTextEditorGroup>
          <RichTextEditorTool name="bold" />
          <RichTextEditorTool name="italic" />
          <RichTextEditorTool name="link" />
        </RichTextEditorGroup>
      </RichTextEditorToolbar>
      <RichTextEditorContent aria-label={label} placeholder={placeholder} ref={field} />
    </RichTextEditor>
  )
}

<Board
  {...boardTemplates.kanban}
  aria-label="Tasks"
  defaultValue={[{ id: '1', text: '<p>Read the <a href="https://loica.dev">docs</a></p>', zone: 'todo' }]}
  minColumnWidth="17rem"
  noteText={(note) => note.text.replace(/<[^>]*>/g, '')}
  renderEditor={(props) => <HtmlEditor {...props} />}
  renderNote={(note) => (
    <RichTextEditor readOnly size="sm" style={compact} value={note.text} variant="unstyled">
      <RichTextEditorContent tabIndex={-1} />
    </RichTextEditor>
  )}
/>`,
      },
    },
  },
  render: () => (
    <Board
      {...boardTemplates.kanban}
      aria-label="Tasks"
      defaultValue={richNotes}
      minColumnWidth="17rem"
      noteText={stripTags}
      renderEditor={(props) => <HtmlEditor {...props} />}
      renderNote={(note) => (
        <RichTextEditor readOnly size="sm" style={compact} value={note.text} variant="unstyled">
          <RichTextEditorContent tabIndex={-1} />
        </RichTextEditor>
      )}
    />
  ),
}

/**
 * The Board built from its parts: a `BoardZone` for each name of the `areas`, with the question the zone answers under
 * its title. The `label` of a zone is also how screen readers hear it when a note moves into it.
 */
export const Compound: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board areas={['ideas ideas', 'good bad']} aria-label="Retrospective">
  <BoardZone label="Ideas" name="ideas">
    <p>What should we try?</p>
  </BoardZone>
  <BoardZone label="Went well" name="good" />
  <BoardZone label="Could be better" name="bad" />
</Board>`,
      },
    },
  },
  render: () => (
    <Board areas={['ideas ideas', 'good bad']} aria-label="Retrospective">
      <BoardZone label="Ideas" name="ideas">
        <p className="m-0 text-muted">What should we try?</p>
      </BoardZone>
      <BoardZone label="Went well" name="good" />
      <BoardZone label="Could be better" name="bad" />
    </Board>
  ),
}

/**
 * Some examples of Board with Tailwind classes. With `variant="unstyled"` the Board keeps the grid, the drag and the
 * keyboard, and the classes are yours. Every element carries a `data-loica-board-*` attribute (`data-loica-board`,
 * `-zone`, `-note`, `-handle`, `-placeholder`), and a note has `data-lifted` while it is picked up and `data-dragging`
 * while it is dragged with the pointer.
 */
export const Tailwind: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board
  {...boardTemplates.kanban}
  aria-label="Tasks"
  className="gap-3 rounded-lg border border-border bg-surface p-3 text-foreground"
  defaultValue={notes}
  variant="unstyled"
/>`,
      },
    },
  },
  render: (args) => (
    <Board
      {...args}
      className="gap-3 rounded-lg border border-border bg-surface p-3 text-foreground [&_[data-loica-board-zone]]:gap-2 [&_[data-loica-board-zone]]:rounded-md [&_[data-loica-board-zone]]:bg-surface-muted [&_[data-loica-board-zone]]:p-2 [&_[data-loica-board-notes]]:gap-2 [&_[data-loica-board-note]]:gap-2 [&_[data-loica-board-note]]:rounded-md [&_[data-loica-board-note]]:border [&_[data-loica-board-note]]:border-border [&_[data-loica-board-note]]:bg-surface [&_[data-loica-board-note]]:p-2 [&_[data-loica-board-placeholder]]:rounded-md [&_[data-loica-board-placeholder]]:border-2 [&_[data-loica-board-placeholder]]:border-dashed [&_[data-loica-board-placeholder]]:border-border"
      variant="unstyled"
    />
  ),
}

/**
 * Some examples of Board with Bootstrap classes: `border rounded p-2 bg-body` on the board. Bootstrap has no class for
 * the inner elements, which the Board does not let you reach with a class, so the story styles them with a rule scoped
 * to the board.
 */
export const Bootstrap: Story = {
  parameters: {
    docs: {
      source: {
        code: `<Board
  {...boardTemplates.kanban}
  aria-label="Tasks"
  className="border rounded p-2 bg-body text-body gap-2"
  defaultValue={notes}
  variant="unstyled"
/>`,
      },
    },
  },
  render: (args) => (
    <>
      <style>{`.bs-board [data-loica-board-zone]{background:var(--bs-secondary-bg);border-radius:var(--bs-border-radius);gap:.5rem;padding:.5rem}.bs-board [data-loica-board-notes]{gap:.5rem}.bs-board [data-loica-board-note]{background:var(--bs-body-bg);border:var(--bs-border-width) solid var(--bs-border-color);border-radius:var(--bs-border-radius);gap:.5rem;padding:.5rem}.bs-board [data-loica-board-placeholder]{border:2px dashed var(--bs-border-color);border-radius:var(--bs-border-radius)}`}</style>
      <Board
        {...args}
        className="bs-board border rounded p-2 bg-body text-body gap-2"
        variant="unstyled"
      />
    </>
  ),
}
