import { fireEvent, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { createRef } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { RadioCard } from '..'
import { Field } from '../../field'
import { RadioGroup, type RadioGroupProps } from '../../radio'

const card = (name: string): HTMLElement =>
  screen.getByRole('radio', { name }).closest('[data-loica-radiocard]') as HTMLElement

function Delivery(props: Readonly<RadioGroupProps>): React.ReactNode {
  return (
    <RadioGroup aria-label="Delivery" name="delivery" {...props}>
      <RadioCard description="Arrives in 3 days" label="Shipping" value="shipping">
        $10
      </RadioCard>
      <RadioCard label="Pickup" value="pickup" />
    </RadioGroup>
  )
}

describe('RadioCard component', () => {
  it('is a radio named by its label and described by the rest', () => {
    render(<Delivery />)
    expect(screen.getByRole('radio', { name: 'Shipping' })).toHaveAccessibleDescription(
      'Arrives in 3 days $10',
    )
    expect(screen.getByRole('radio', { name: 'Pickup' })).not.toHaveAttribute('aria-describedby')
  })

  it('adds the description it is given', () => {
    render(
      <RadioGroup aria-label="Delivery">
        <RadioCard aria-describedby="note" description="Today" label="Pickup" value="pickup" />
        <p id="note">Not on Sundays</p>
      </RadioGroup>,
    )
    expect(screen.getByRole('radio')).toHaveAccessibleDescription('Today Not on Sundays')
  })

  it.each(['Shipping', 'Arrives in 3 days', '$10'])('is chosen with a click on %s', async (text) => {
    const onValueChange = vi.fn()
    render(<Delivery defaultValue="pickup" onValueChange={onValueChange} />)

    await userEvent.click(screen.getByText(text))

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith('shipping', expect.anything())
    expect(screen.getByRole('radio', { name: 'Shipping' })).toBeChecked()
    expect(card('Shipping')).toHaveAttribute('data-checked')
    expect(card('Pickup')).not.toHaveAttribute('data-checked')
  })

  it('does not change when it is disabled, alone or by the group', async () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <RadioGroup aria-label="Delivery" onValueChange={onValueChange}>
        <RadioCard disabled label="Shipping" value="shipping" />
      </RadioGroup>,
    )
    await userEvent.click(screen.getByText('Shipping'))
    expect(screen.getByRole('radio')).toBeDisabled()
    expect(card('Shipping')).toHaveAttribute('data-disabled')

    rerender(<Delivery disabled onValueChange={onValueChange} />)
    await userEvent.click(screen.getByText('Pickup'))
    expect(card('Pickup')).toHaveAttribute('data-disabled')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('keeps the choice of a read-only group', async () => {
    const onValueChange = vi.fn()
    render(<Delivery defaultValue="pickup" onValueChange={onValueChange} readOnly />)

    await userEvent.click(screen.getByText('Shipping'))

    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.getByRole('radio', { name: 'Pickup' })).toBeChecked()
    expect(card('Pickup')).toHaveAttribute('data-readonly')
  })

  it('takes the look of the group', () => {
    const { rerender } = render(<Delivery />)
    expect(card('Pickup')).toHaveClass('radiocard', 'md', 'solid')
    expect(card('Pickup')).toHaveStyle('--radiocard-color: var(--loica-color-primary-text)')

    rerender(<Delivery colorScheme="success" size="lg" variant="outline" />)
    expect(card('Pickup')).toHaveClass('radiocard', 'lg', 'outline')
    expect(card('Pickup')).toHaveStyle('--radiocard-color: var(--loica-color-success-text)')
  })

  it('follows the invalid state of the Field of its group', () => {
    render(
      <Field errorText="Choose one" label="Delivery">
        <RadioGroup>
          <RadioCard label="Pickup" value="pickup" />
        </RadioGroup>
      </Field>,
    )
    expect(screen.getByRole('radiogroup', { name: 'Delivery' })).toBeInvalid()
    expect(card('Pickup')).toHaveAttribute('data-invalid')
    expect(card('Pickup')).toHaveStyle('--radiocard-color: var(--loica-color-error-text)')
  })

  it('gives the class, the style and the native attributes to the card and the ref to the input', () => {
    const ref = createRef<HTMLInputElement>()
    const onMouseEnter = vi.fn()
    render(
      <RadioGroup aria-label="Delivery" variant="unstyled">
        <RadioCard
          className="mine"
          id="pickup-card"
          label="Pickup"
          onMouseEnter={onMouseEnter}
          ref={ref}
          style={{ color: 'red' }}
          value="pickup"
        />
      </RadioGroup>,
    )
    fireEvent.mouseEnter(card('Pickup'))

    expect(ref.current).toBe(screen.getByRole('radio'))
    expect(card('Pickup')).toHaveAttribute('class', 'mine')
    expect(card('Pickup')).toHaveAttribute('id', 'pickup-card')
    expect(card('Pickup').style.color).toBe('red')
    expect(onMouseEnter).toHaveBeenCalledTimes(1)
  })

  it('throws outside a RadioGroup', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(() => render(<RadioCard label="Pickup" value="pickup" />)).toThrow(
      'RadioCard must be used within a <RadioGroup>',
    )
  })

  it('works with react-hook-form', async () => {
    const onSubmit = vi.fn()
    function Checkout(): React.ReactNode {
      const { control, handleSubmit } = useForm({ defaultValues: { delivery: '' } })
      return (
        <form
          onSubmit={(event) => {
            void handleSubmit((values) => {
              onSubmit(values)
            })(event)
          }}
        >
          <Controller
            control={control}
            name="delivery"
            render={({ field, fieldState }) => (
              <RadioGroup
                aria-invalid={fieldState.invalid}
                aria-label="Delivery"
                name={field.name}
                onValueChange={field.onChange}
                value={field.value}
              >
                <RadioCard label="Shipping" ref={field.ref} value="shipping" />
                <RadioCard label="Pickup" value="pickup" />
              </RadioGroup>
            )}
            rules={{ required: true }}
          />
          <button type="submit">Send</button>
        </form>
      )
    }
    render(<Checkout />)

    await userEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('radio', { name: 'Shipping' })).toHaveFocus()

    await userEvent.click(screen.getByText('Pickup'))
    await userEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSubmit).toHaveBeenCalledWith({ delivery: 'pickup' })
  })
})
