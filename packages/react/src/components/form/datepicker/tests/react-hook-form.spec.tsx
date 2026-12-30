import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { Controller, useForm } from 'react-hook-form'
import { DatePicker } from '..'
import type { DateRange } from '../datepicker'

interface Values {
  date: DateRange
}

const emptyRange = { startDate: null, endDate: null }

function BookingForm({
  defaultDate = emptyRange,
  range: isRange = false,
  required: isRequired = true,
  onSubmit,
}: {
  defaultDate?: DateRange
  range?: boolean
  required?: boolean
  onSubmit: (values: Values) => void
}): React.ReactNode {
  const { control, handleSubmit } = useForm<Values>({ defaultValues: { date: defaultDate } })

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event)
      }}
    >
      <Controller
        control={control}
        name="date"
        render={({ field, fieldState }) => (
          <>
            <DatePicker
              aria-describedby="date-error"
              aria-invalid={fieldState.invalid}
              ref={field.ref}
              range={isRange}
              name={field.name}
              onBlur={field.onBlur}
              onValueChange={field.onChange}
              value={field.value}
            />
            {fieldState.error ? <p id="date-error">{fieldState.error.message}</p> : null}
          </>
        )}
        rules={{
          validate: ({ startDate, endDate }) =>
            !isRequired ||
            (startDate !== null && (!isRange || endDate !== null)) || 'Pick a date',
        }}
      />
      <button type="submit">Submit</button>
    </form>
  )
}

const submit = (): void => {
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }))
}

const pickDay = (day: number): void => {
  const button = Array.from(
    document.querySelectorAll<HTMLElement>('[data-date]:not([aria-hidden])'),
  ).find((element) => Number(element.dataset.date?.split('-')[2]) === day) as HTMLElement
  fireEvent.click(button)
}

describe('DatePicker with react-hook-form', () => {
  it('shows the error and focuses the input when the rule fails', async () => {
    const onSubmit = vi.fn()
    render(<BookingForm onSubmit={onSubmit} />)

    submit()

    const input = screen.getByRole('textbox')
    await waitFor(() => {
      expect(input).toHaveAccessibleDescription(/^Pick a date/)
    })
    expect(onSubmit).not.toHaveBeenCalled()
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('name', 'date')
  })

  it('submits the picked date', async () => {
    const onSubmit = vi.fn()
    render(<BookingForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByRole('button', { name: 'Open calendar' }))
    pickDay(15)
    submit()
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })

    const { date } = onSubmit.mock.calls[0][0] as Values
    expect(date.startDate?.getDate()).toBe(15)
    expect(date.endDate).toBeNull()
  })

  it('submits a picked range', async () => {
    const onSubmit = vi.fn()
    render(<BookingForm range onSubmit={onSubmit} />)

    fireEvent.click(screen.getByRole('button', { name: 'Open calendar' }))
    pickDay(10)
    pickDay(12)
    submit()
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })

    const { date } = onSubmit.mock.calls[0][0] as Values
    expect(date.startDate?.getDate()).toBe(10)
    expect(date.endDate?.getDate()).toBe(12)
    expect(screen.queryByText('Pick a date')).not.toBeInTheDocument()
  })

  it('submits a range that was typed and sent right away, without waiting', async () => {
    const onSubmit = vi.fn()
    render(<BookingForm range onSubmit={onSubmit} />)

    await userEvent.type(screen.getByRole('textbox'), '10/01/2026 - 10/05/2026{Enter}')

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })
    const { date } = onSubmit.mock.calls[0][0] as Values
    expect(date.startDate?.getDate()).toBe(1)
    expect(date.endDate?.getDate()).toBe(5)
    expect(screen.queryByText('Pick a date')).not.toBeInTheDocument()
  })

  it('submits null when an optional date is emptied and sent with Enter', async () => {
    const onSubmit = vi.fn()
    render(
      <BookingForm
        defaultDate={{ startDate: new Date(2026, 11, 20), endDate: null }}
        onSubmit={onSubmit}
        required={false}
      />,
    )

    await userEvent.clear(screen.getByRole('textbox'))
    await userEvent.keyboard('{Enter}')

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })
    expect((onSubmit.mock.calls[0][0] as Values).date).toEqual(emptyRange)
  })

  it('shows the error when a required date is emptied and sent with Enter', async () => {
    const onSubmit = vi.fn()
    render(
      <BookingForm
        defaultDate={{ startDate: new Date(2026, 11, 20), endDate: null }}
        onSubmit={onSubmit}
      />,
    )

    await userEvent.clear(screen.getByRole('textbox'))
    await userEvent.keyboard('{Enter}')

    expect(await screen.findByText('Pick a date')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
