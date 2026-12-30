import type { FormEvent, ReactNode } from 'react'
import { createRef, useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerField,
  DatePickerInput,
  DatePickerTrigger,
  type DatePickerProps,
  type DateRange,
} from '..'
import { LocaleProvider } from '../../../../locale/locale-provider'
import { es } from '../../../../locales/es'

const empty: DateRange = { startDate: null, endDate: null }
const day: DateRange = { startDate: new Date(2026, 11, 20), endDate: null }
const days: DateRange = { startDate: new Date(2026, 11, 20), endDate: new Date(2026, 11, 24) }

function Example({
  initial = day,
  onValueChange,
  ...props
}: Partial<DatePickerProps> & { initial?: DateRange }): ReactNode {
  const [value, setValue] = useState(initial)
  return (
    <>
      <DatePicker
        {...props}
        onValueChange={(next) => {
          onValueChange?.(next)
          setValue(next)
        }}
        value={value}
      />
      <button
        onClick={() => {
          setValue({ startDate: new Date(2027, 0, 5), endDate: null })
        }}
        type="button"
      >
        Set
      </button>
    </>
  )
}

const input = (): HTMLElement => screen.getByRole('textbox')
const clearButton = (): HTMLElement => screen.getByRole('button', { name: 'Clear' })
const queryClear = (): HTMLElement | null => screen.queryByRole('button', { name: 'Clear' })

describe('DatePicker emptying the field', () => {
  it.each([
    ['a day', { initial: day }],
    ['a range', { initial: days, range: true }],
    ['a month', { initial: day, picker: 'month' as const }],
  ])('clears the value of %s once', async (_, props) => {
    const onValueChange = vi.fn()
    render(<Example {...props} onValueChange={onValueChange} />)

    await userEvent.clear(input())
    await userEvent.tab()

    expect(onValueChange.mock.calls).toEqual([[empty]])
    expect(input()).toHaveValue('')
  })

  it('does not call when there was no value', async () => {
    const onValueChange = vi.fn()
    render(<Example initial={empty} onValueChange={onValueChange} />)

    await userEvent.type(input(), '12')
    await userEvent.clear(input())

    expect(input()).toHaveValue('')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('does not call for a half-erased text', () => {
    const onValueChange = vi.fn()
    render(<Example displayFormat="dd/mm/yyyy" onValueChange={onValueChange} />)

    fireEvent.change(input(), { target: { value: '20/12/' } })

    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('takes a date typed after it, also the same one', async () => {
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)

    await userEvent.clear(input())
    await userEvent.type(input(), '12202026')

    expect(onValueChange.mock.calls).toEqual([[empty], [day]])
    expect(input()).toHaveValue('12/20/2026')
  })

  it('shows and keeps a date the parent sets after it', async () => {
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)

    await userEvent.clear(input())
    await userEvent.click(screen.getByRole('button', { name: 'Set' }))

    expect(input()).toHaveValue('01/05/2027')
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })
})

describe('DatePicker value changed by the parent after typing', () => {
  it.each([
    ['a day', '12202026', {}, day],
    ['a range', '1220202612242026', { range: true }, days],
    ['a month', '122026', { picker: 'month' as const }, { ...empty, startDate: new Date(2026, 11, 1) }],
  ])('does not commit %s again when it is reset', (_, text, props, typed) => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <DatePicker {...props} onValueChange={onValueChange} value={empty} />,
    )
    fireEvent.change(input(), { target: { value: text } })
    rerender(<DatePicker {...props} onValueChange={onValueChange} value={typed} />)
    rerender(<DatePicker {...props} onValueChange={onValueChange} value={{ ...empty }} />)

    expect(onValueChange.mock.calls).toEqual([[typed]])
    expect(input()).toHaveValue('')
  })

  it('shows another date without committing the typed one again', async () => {
    const onValueChange = vi.fn()
    render(<Example initial={empty} onValueChange={onValueChange} />)

    await userEvent.type(input(), '12202026')
    await userEvent.click(screen.getByRole('button', { name: 'Set' }))

    expect(onValueChange.mock.calls).toEqual([[day]])
    expect(input()).toHaveValue('01/05/2027')
  })
})

describe('DatePicker clearable', () => {
  it('shows the button only with clearable, a value and an editable field', () => {
    const { rerender } = render(<DatePicker onValueChange={vi.fn()} value={day} />)
    expect(queryClear()).toBeNull()
    rerender(<DatePicker clearable onValueChange={vi.fn()} value={day} />)
    expect(queryClear()).toBeInTheDocument()
    rerender(<DatePicker clearable disabled onValueChange={vi.fn()} value={day} />)
    expect(queryClear()).toBeNull()
    rerender(<DatePicker clearable onValueChange={vi.fn()} readOnly value={day} />)
    expect(queryClear()).toBeNull()
    rerender(<DatePicker clearable onValueChange={vi.fn()} value={empty} />)
    expect(queryClear()).toBeNull()
  })

  it.each([
    ['a day', { initial: day }],
    ['a range', { initial: days, range: true }],
    ['a month', { initial: day, picker: 'month' as const }],
    ['an unstyled one', { initial: day, variant: 'unstyled' as const }],
  ])('clears %s, keeps the calendar closed and focuses the field', async (_, props) => {
    const onValueChange = vi.fn()
    render(<Example clearable {...props} onValueChange={onValueChange} />)

    await userEvent.click(clearButton())

    expect(onValueChange.mock.calls).toEqual([[empty]])
    expect(input()).toHaveValue('')
    expect(input()).toHaveFocus()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(queryClear()).toBeNull()
  })

  it('does not commit again a date that was typed', async () => {
    const onValueChange = vi.fn()
    render(<Example clearable initial={empty} onValueChange={onValueChange} />)

    await userEvent.type(input(), '12202026')
    await userEvent.click(clearButton())

    expect(onValueChange.mock.calls).toEqual([[day], [empty]])
    expect(input()).toHaveValue('')
  })

  it('closes the calendar when it is open', () => {
    render(<Example clearable />)
    fireEvent.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.click(document.querySelector('[data-loica-datepicker-clear]') as HTMLElement)

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(input()).toHaveFocus()
  })

  it('does not submit the form', async () => {
    const onSubmit = vi.fn((event: FormEvent) => {
      event.preventDefault()
    })
    render(
      <form onSubmit={onSubmit}>
        <Example clearable />
      </form>,
    )

    await userEvent.click(clearButton())

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('takes its name from the LocaleProvider, with a default for messages without it', () => {
    const { rerender } = render(
      <LocaleProvider locale="es" messages={es}>
        <Example clearable />
      </LocaleProvider>,
    )
    expect(screen.getByRole('button', { name: 'Borrar' })).toBeInTheDocument()

    rerender(
      <LocaleProvider messages={{ datePicker: { apply: 'Ok', clear: undefined } }}>
        <Example clearable />
      </LocaleProvider>,
    )
    expect(clearButton()).toBeInTheDocument()
  })

  it('goes where the DatePickerClear is, with its own label, class and ref', async () => {
    const ref = createRef<HTMLElement>()
    const onValueChange = vi.fn()
    render(
      <Example clearable onValueChange={onValueChange} variant="unstyled">
        <DatePickerInput>
          <DatePickerTrigger position="before" />
          <DatePickerField />
          <DatePickerClear className="mine" label="Remove date" ref={ref} />
        </DatePickerInput>
        <DatePickerCalendar />
      </Example>,
    )
    const button = screen.getByRole('button', { name: 'Remove date' })
    expect(ref.current).toBe(button)
    expect(button).toHaveAttribute('class', 'mine')

    await userEvent.click(button)

    expect(onValueChange).toHaveBeenCalledWith(empty)
    expect(input()).toHaveFocus()
  })

  it('throws outside a DatePickerInput', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(() =>
      render(
        <DatePicker clearable onValueChange={vi.fn()} value={day}>
          <DatePickerClear />
        </DatePicker>,
      ),
    ).toThrow('DatePickerClear must be used within a <DatePickerInput>')
  })
})
