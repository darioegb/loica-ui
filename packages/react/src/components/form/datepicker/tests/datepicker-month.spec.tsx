import type { ReactElement } from 'react'
import { useState } from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { DatePicker, DatePickerPage } from '..'
import { LocaleProvider } from '../../../../locale/locale-provider'
import { es } from '../../../../locales/es'
import type { DateRange } from '../datepicker'
import { getDateFromDateString, getDateFormatByLanguage } from '../../../../utils/dates'

afterEach(() => {
  document.documentElement.removeAttribute('dir')
  vi.restoreAllMocks()
})

const openCalendar = (): void => {
  fireEvent.click(screen.getByRole('button', { name: 'Open calendar' }))
}

const monthOption = (name: string): HTMLElement =>
  screen.getByRole('button', { name: new RegExp(`^${name}$`) })

const yearButton = (): HTMLElement =>
  document.querySelector<HTMLElement>('[data-loica-datepicker-year-button]') as HTMLElement

const yearOption = (name: string): HTMLElement =>
  within(
    document.querySelector<HTMLElement>('[data-loica-datepicker-years]') as HTMLElement,
  ).getByRole('button', { name })

const value = (year: number, month: number): DateRange => ({
  endDate: null,
  startDate: new Date(year, month, 1),
})

describe('DatePicker picker="month"', () => {
  it('opens on the months, with no days, weekdays or month button', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 2)} />)
    openCalendar()

    expect(monthOption('January')).toBeInTheDocument()
    expect(monthOption('December')).toBeInTheDocument()
    expect(document.querySelector('[data-date]')).toBeNull()
    expect(document.querySelector('[data-loica-datepicker-month-button]')).toBeNull()
    expect(document.querySelector('[data-loica-datepicker-separator]')).toBeNull()
    expect(yearButton()).toHaveTextContent('2026')
  })

  it('marks the month of the value, and only in its year', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 2)} />)
    openCalendar()

    expect(monthOption('March')).toHaveAttribute('aria-pressed', 'true')
    expect(monthOption('April')).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(screen.getByRole('button', { name: 'Next year' }))
    expect(yearButton()).toHaveTextContent('2027')
    expect(monthOption('March')).toHaveAttribute('aria-pressed', 'false')
  })

  it('picks a month with the first day of it, and closes', () => {
    const onValueChange = vi.fn()
    render(<DatePicker onValueChange={onValueChange} picker="month" />)
    openCalendar()
    const year = Number(yearButton().textContent)

    fireEvent.click(monthOption('June'))

    expect(onValueChange).toHaveBeenCalledWith({ endDate: null, startDate: new Date(year, 5, 1) })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveValue(`06/${year}`)
  })

  it('moves a year at a time with the arrows', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 0)} />)
    openCalendar()

    fireEvent.click(screen.getByRole('button', { name: 'Next year' }))
    fireEvent.click(screen.getByRole('button', { name: 'Next year' }))
    expect(yearButton()).toHaveTextContent('2028')

    fireEvent.click(screen.getByRole('button', { name: 'Previous year' }))
    expect(yearButton()).toHaveTextContent('2027')
  })

  it('picks the year from the list and goes back to the months', () => {
    const onValueChange = vi.fn()
    render(<DatePicker onValueChange={onValueChange} picker="month" value={value(2026, 0)} />)
    openCalendar()

    fireEvent.click(yearButton())
    expect(yearButton()).toHaveAttribute('aria-expanded', 'true')
    expect(document.querySelector('[data-loica-datepicker-years]')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous years' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '2030' }))
    expect(yearButton()).toHaveTextContent('2030')
    expect(document.querySelector('[data-loica-datepicker-months]')).toBeInTheDocument()
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.click(monthOption('May'))
    expect(onValueChange).toHaveBeenCalledWith(value(2030, 4))
  })

  it('closes the list of years with the year button, back on the months', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 0)} />)
    openCalendar()

    fireEvent.click(yearButton())
    fireEvent.click(yearButton())

    expect(document.querySelector('[data-loica-datepicker-months]')).toBeInTheDocument()
    expect(document.querySelector('[data-loica-datepicker-years]')).toBeNull()
  })

  it('starts the list of years at the year it shows', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 0)} />)
    openCalendar()
    for (let step = 0; step < 25; step += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Next year' }))
    }

    fireEvent.click(yearButton())

    expect(yearOption('2051')).toHaveAttribute('aria-pressed', 'true')
  })

  it('holds the pick until Apply when it has a footer', () => {
    const onValueChange = vi.fn()
    render(<DatePicker onValueChange={onValueChange} picker="month" showFooter />)
    openCalendar()
    const year = Number(yearButton().textContent)

    fireEvent.click(monthOption('August'))
    expect(onValueChange).not.toHaveBeenCalled()
    expect(monthOption('August')).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(onValueChange).toHaveBeenCalledWith(value(year, 7))
  })

  it('ignores range', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" range />)
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'mm/yyyy')
    openCalendar()
    expect(document.querySelectorAll('[data-loica-datepicker-page]')).toHaveLength(1)
  })

  it('works as a panel, which stays open', () => {
    const onValueChange = vi.fn()
    render(<DatePicker onValueChange={onValueChange} panel picker="month" value={value(2026, 0)} />)

    fireEvent.click(monthOption('February'))

    expect(onValueChange).toHaveBeenCalledWith(value(2026, 1))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('follows a controlled value', () => {
    function Controlled(): ReactElement {
      const [current, setCurrent] = useState<DateRange>(value(2026, 2))
      return (
        <>
          <DatePicker onValueChange={setCurrent} picker="month" value={current} />
          <button onClick={() => setCurrent(value(2031, 10))} type="button">
            Set
          </button>
        </>
      )
    }
    render(<Controlled />)
    expect(screen.getByRole('textbox')).toHaveValue('03/2026')

    fireEvent.click(screen.getByRole('button', { name: 'Set' }))

    expect(screen.getByRole('textbox')).toHaveValue('11/2031')
  })

  describe('minDate and maxDate', () => {
    it('disables the months entirely outside them, not the ones they touch', () => {
      render(
        <DatePicker
          maxDate={new Date(2026, 8, 10)}
          minDate={new Date(2026, 2, 15)}
          onValueChange={vi.fn()}
          picker="month"
          value={value(2026, 5)}
        />,
      )
      openCalendar()

      expect(monthOption('February')).toBeDisabled()
      expect(monthOption('March')).toBeEnabled()
      expect(monthOption('September')).toBeEnabled()
      expect(monthOption('October')).toBeDisabled()
    })

    it('does not pick a disabled month', () => {
      const onValueChange = vi.fn()
      render(
        <DatePicker
          minDate={new Date(2026, 5, 1)}
          onValueChange={onValueChange}
          picker="month"
          value={value(2026, 6)}
        />,
      )
      openCalendar()

      fireEvent.click(monthOption('January'))

      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('disables the years outside them', () => {
      render(
        <DatePicker
          maxDate={new Date(2030, 0, 1)}
          minDate={new Date(2028, 0, 1)}
          onValueChange={vi.fn()}
          picker="month"
          value={value(2026, 0)}
        />,
      )
      openCalendar()
      fireEvent.click(yearButton())

      expect(yearOption('2027')).toBeDisabled()
      expect(yearOption('2028')).toBeEnabled()
      expect(yearOption('2030')).toBeEnabled()
      expect(yearOption('2031')).toBeDisabled()
    })
  })

  describe('the input', () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it('shows the format of the locale with no day', () => {
      render(<DatePicker locale="es" onValueChange={vi.fn()} picker="month" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'mm/yyyy')

      render(<DatePicker locale="ja" onValueChange={vi.fn()} picker="month" />)
      expect(screen.getAllByRole('textbox')[1]).toHaveAttribute('placeholder', 'yyyy/mm')
    })

    it('takes a displayFormat of its own', () => {
      render(
        <DatePicker
          displayFormat="yyyy-mm"
          onValueChange={vi.fn()}
          picker="month"
          value={value(2026, 2)}
        />,
      )
      expect(screen.getByRole('textbox')).toHaveValue('2026-03')
      expect(screen.getByText('Format: yyyy-mm')).toBeInTheDocument()
    })

    it('masks what is typed', () => {
      render(<DatePicker onValueChange={vi.fn()} picker="month" />)
      const input = screen.getByRole<HTMLInputElement>('textbox')

      fireEvent.change(input, { target: { value: '032026' } })

      expect(input).toHaveValue('03/2026')
    })

    it('commits a typed month with its first day', () => {
      vi.useFakeTimers()
      const onValueChange = vi.fn()
      render(<DatePicker onValueChange={onValueChange} picker="month" />)

      fireEvent.change(screen.getByRole('textbox'), { target: { value: '032026' } })
      act(() => {
        vi.advanceTimersByTime(600)
      })

      expect(onValueChange).toHaveBeenCalledWith(value(2026, 2))
    })

    it('does not commit a typed month that does not exist', () => {
      vi.useFakeTimers()
      const onValueChange = vi.fn()
      render(<DatePicker onValueChange={onValueChange} picker="month" />)

      fireEvent.change(screen.getByRole('textbox'), { target: { value: '132026' } })
      act(() => {
        vi.advanceTimersByTime(600)
      })

      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('moves the calendar to the typed month', () => {
      vi.useFakeTimers()
      render(<DatePicker onValueChange={vi.fn()} picker="month" />)

      fireEvent.change(screen.getByRole('textbox'), { target: { value: '112031' } })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      openCalendar()

      expect(yearButton()).toHaveTextContent('2031')
      expect(monthOption('November')).toHaveAttribute('aria-pressed', 'true')
    })
  })

  describe('focus and keys', () => {
    it('opens with the focus on the month of the value', () => {
      render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 6)} />)
      openCalendar()

      expect(monthOption('July')).toHaveFocus()
    })

    it('opens with the focus on the first month that can be picked when there is no value', () => {
      render(
        <DatePicker
          minDate={new Date(new Date().getFullYear(), 5, 1)}
          onValueChange={vi.fn()}
          picker="month"
        />,
      )
      openCalendar()

      expect(monthOption('June')).toHaveFocus()
    })

    it('moves between the months with the arrow keys, skipping the disabled ones', () => {
      render(
        <DatePicker
          minDate={new Date(2026, 1, 1)}
          onValueChange={vi.fn()}
          picker="month"
          value={value(2026, 2)}
        />,
      )
      openCalendar()
      const press = (key: string): void => {
        fireEvent.keyDown(document.activeElement as HTMLElement, { key })
      }

      press('ArrowRight')
      expect(monthOption('April')).toHaveFocus()
      press('ArrowLeft')
      press('ArrowLeft')
      expect(monthOption('February')).toHaveFocus()
      press('ArrowLeft')
      expect(monthOption('February')).toHaveFocus()
      press('End')
      expect(monthOption('December')).toHaveFocus()
      press('Home')
      expect(monthOption('February')).toHaveFocus()
    })

    it('moves a row with the up and down keys by the columns of the grid', () => {
      const original = window.getComputedStyle.bind(window)
      vi.spyOn(window, 'getComputedStyle').mockImplementation(
        (element, pseudo) =>
          new Proxy(original(element, pseudo), {
            get: (target, property) => {
              if (property === 'gridTemplateColumns') return '1fr 1fr 1fr'
              const found: unknown = Reflect.get(target, property)
              return typeof found === 'function'
                ? (found as (...args: unknown[]) => unknown).bind(target)
                : found
            },
          }),
      )
      render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 4)} />)
      openCalendar()

      fireEvent.keyDown(monthOption('May'), { key: 'ArrowDown' })
      expect(monthOption('August')).toHaveFocus()
      fireEvent.keyDown(monthOption('August'), { key: 'ArrowUp' })
      expect(monthOption('May')).toHaveFocus()
      fireEvent.keyDown(monthOption('May'), { key: 'ArrowUp' })
      fireEvent.keyDown(monthOption('February'), { key: 'ArrowUp' })
      expect(monthOption('February')).toHaveFocus()
    })

    it('mirrors the left and right keys in a right-to-left page', () => {
      document.documentElement.setAttribute('dir', 'rtl')
      render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 4)} />)
      openCalendar()

      fireEvent.keyDown(monthOption('May'), { key: 'ArrowLeft' })

      expect(monthOption('June')).toHaveFocus()
    })

    it('leaves the other keys alone', () => {
      render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 4)} />)
      openCalendar()

      const notPrevented = fireEvent.keyDown(monthOption('May'), { key: 'a' })

      expect(notPrevented).toBe(true)
      expect(monthOption('May')).toHaveFocus()
    })
  })

  describe('texts', () => {
    it('names the arrows with the texts of the LocaleProvider', () => {
      render(
        <LocaleProvider
          locale="es"
          messages={{
            datePicker: { ...es.datePicker, nextYear: 'Siguiente', previousYear: 'Anterior' },
          }}
        >
          <DatePicker onValueChange={vi.fn()} picker="month" />
        </LocaleProvider>,
      )
      fireEvent.click(screen.getByRole('button', { name: 'Abrir calendario' }))

      expect(screen.getByRole('button', { name: 'Siguiente' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Anterior' })).toBeInTheDocument()
    })

    it('has the year texts in the bundled languages', () => {
      render(
        <LocaleProvider locale="es" messages={es}>
          <DatePicker onValueChange={vi.fn()} picker="month" />
        </LocaleProvider>,
      )
      fireEvent.click(screen.getByRole('button', { name: 'Abrir calendario' }))

      expect(screen.getByRole('button', { name: 'Año siguiente' })).toBeInTheDocument()
    })
  })

  it('keeps the arrows of a day picker on the month', () => {
    render(<DatePicker onValueChange={vi.fn()} />)
    openCalendar()

    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Next year' })).toBeNull()
  })

  it('keeps the page status for the screen readers', () => {
    render(<DatePicker onValueChange={vi.fn()} picker="month" value={value(2026, 2)} />)
    openCalendar()

    expect(document.querySelector('[data-loica-datepicker-status]')).toHaveTextContent('March 2026')
  })

  it('builds a page of its own from the parts', () => {
    render(
      <DatePicker onValueChange={vi.fn()} panel picker="month" value={value(2026, 2)}>
        <div role="dialog">
          <DatePickerPage />
        </div>
      </DatePicker>,
    )

    expect(within(screen.getByRole('dialog')).getByRole('button', { name: 'March' })).toBeEnabled()
  })
})

describe('dates without a day', () => {
  it('gives the month format of a language', () => {
    expect(getDateFormatByLanguage('en', false)).toBe('mm/yyyy')
    expect(getDateFormatByLanguage('ja', false)).toBe('yyyy/mm')
    expect(getDateFormatByLanguage('en')).toBe('mm/dd/yyyy')
  })

  it('reads a date from a format that has no day as its first day', () => {
    expect(getDateFromDateString('03/2026', 'mm/yyyy')).toEqual(new Date(2026, 2, 1))
    expect(getDateFromDateString('2026-11', 'yyyy-mm')).toEqual(new Date(2026, 10, 1))
  })
})
