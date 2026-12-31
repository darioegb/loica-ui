import { act, fireEvent, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { Field } from '../../field'
import { NumberInput } from '..'
import type { NumberInputProps } from '..'
import { LocaleProvider } from '../../../../locale'

const spin = (): HTMLInputElement => screen.getByRole('spinbutton')
const up = (): HTMLElement => screen.getByRole('button', { name: 'Increase' })
const down = (): HTMLElement => screen.getByRole('button', { name: 'Decrease' })

function Controlled(props: Readonly<NumberInputProps>) {
  const [value, setValue] = useState<number | null>(5)
  return (
    <>
      <NumberInput {...props} onValueChange={setValue} value={value} />
      <output>{value === null ? 'empty' : value}</output>
    </>
  )
}

describe('NumberInput component', () => {
  describe('rendering', () => {
    it('is a spinbutton', () => {
      render(<NumberInput aria-label="Quantity" />)
      expect(spin()).toHaveAttribute('type', 'text')
      expect(spin()).toHaveAttribute('inputmode', 'decimal')
      expect(spin()).toHaveAttribute('autocomplete', 'off')
    })

    it('is empty by default and has no aria-valuenow', () => {
      render(<NumberInput aria-label="Quantity" />)
      expect(spin()).toHaveValue('')
      expect(spin()).not.toHaveAttribute('aria-valuenow')
    })

    it('shows the default value', () => {
      render(<NumberInput aria-label="Quantity" defaultValue={4} />)
      expect(spin()).toHaveValue('4')
      expect(spin()).toHaveAttribute('aria-valuenow', '4')
    })

    it('exposes the range', () => {
      render(<NumberInput aria-label="Quantity" max={10} min={1} />)
      expect(spin()).toHaveAttribute('aria-valuemin', '1')
      expect(spin()).toHaveAttribute('aria-valuemax', '10')
    })

    it('is an outline, medium, rounded control by default', () => {
      const { container } = render(<NumberInput aria-label="Quantity" />)
      expect(container.firstChild).toHaveClass('control', 'outline', 'md', 'rounded')
    })

    it.each(['outline', 'filled', 'underline'] as const)('supports the %s variant', (variant) => {
      const { container } = render(<NumberInput aria-label="Quantity" variant={variant} />)
      expect(container.firstChild).toHaveClass(variant)
    })

    it.each(['sm', 'md', 'lg'] as const)('supports the %s size', (size) => {
      const { container } = render(<NumberInput aria-label="Quantity" size={size} />)
      expect(container.firstChild).toHaveClass(size)
    })

    it('supports the pill shape', () => {
      const { container } = render(<NumberInput aria-label="Quantity" shape="pill" />)
      expect(container.firstChild).toHaveClass('pill')
    })

    it('takes its color from the color scheme', () => {
      const { container } = render(<NumberInput aria-label="Quantity" colorScheme="success" />)
      expect(container.firstChild).toHaveStyle({
        '--numberinput-color': 'var(--loica-color-success-text)',
      })
    })

    it('keeps the className and style on the control', () => {
      const { container } = render(
        <NumberInput aria-label="Quantity" className="mine" style={{ width: '200px' }} />,
      )
      expect(container.firstChild).toHaveClass('control', 'mine')
      expect(container.firstChild).toHaveStyle({ width: '200px' })
    })

    it('marks the control as invalid and disabled', () => {
      const { container, rerender } = render(<NumberInput aria-invalid aria-label="Quantity" />)
      expect(container.firstChild).toHaveClass('invalid')
      rerender(<NumberInput aria-label="Quantity" disabled />)
      expect(container.firstChild).toHaveClass('disabled')
      expect(spin()).toBeDisabled()
    })

    it('forwards the ref to the input and the attributes', () => {
      const ref = createRef<HTMLInputElement>()
      render(<NumberInput aria-label="Quantity" id="qty" placeholder="0" ref={ref} title="Qty" />)
      expect(ref.current).toBe(spin())
      expect(spin()).toHaveAttribute('id', 'qty')
      expect(spin()).toHaveAttribute('placeholder', '0')
      expect(spin()).toHaveAttribute('title', 'Qty')
    })

    it('uses the numeric keyboard without decimals', () => {
      render(<NumberInput aria-label="Quantity" precision={0} />)
      expect(spin()).toHaveAttribute('inputmode', 'numeric')
    })
  })

  describe('typing', () => {
    it('calls onValueChange with the number', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" onValueChange={onValueChange} />)
      await userEvent.type(spin(), '42')
      expect(onValueChange).toHaveBeenLastCalledWith(42)
      expect(spin()).toHaveValue('42')
    })

    it('keeps a partial number while the user types', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" onValueChange={onValueChange} />)
      await userEvent.type(spin(), '1.')
      expect(spin()).toHaveValue('1.')
      expect(onValueChange).toHaveBeenLastCalledWith(1)
      await userEvent.type(spin(), '5')
      expect(spin()).toHaveValue('1.5')
      expect(onValueChange).toHaveBeenLastCalledWith(1.5)
    })

    it('accepts a comma as the decimal separator', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" onValueChange={onValueChange} />)
      await userEvent.type(spin(), '2,5')
      expect(onValueChange).toHaveBeenLastCalledWith(2.5)
    })

    it('accepts a minus sign and reports an empty value for it', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" onValueChange={onValueChange} />)
      await userEvent.type(spin(), '-')
      expect(spin()).toHaveValue('-')
      expect(onValueChange).not.toHaveBeenCalled()
      await userEvent.type(spin(), '3')
      expect(onValueChange).toHaveBeenLastCalledWith(-3)
    })

    it('rejects the characters that are not part of a number', async () => {
      render(<NumberInput aria-label="Quantity" />)
      await userEvent.type(spin(), '1a2b')
      expect(spin()).toHaveValue('12')
    })

    it('rejects a decimal separator when the precision is zero', async () => {
      render(<NumberInput aria-label="Quantity" precision={0} />)
      await userEvent.type(spin(), '1.5')
      expect(spin()).toHaveValue('15')
    })

    it('reports null when the text is cleared', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" defaultValue={3} onValueChange={onValueChange} />)
      await userEvent.clear(spin())
      expect(onValueChange).toHaveBeenLastCalledWith(null)
    })

    it('does not change when it is read only', async () => {
      const onValueChange = vi.fn()
      render(
        <NumberInput
          aria-label="Quantity"
          defaultValue={3}
          onValueChange={onValueChange}
          readOnly
        />,
      )
      await userEvent.type(spin(), '9')
      expect(spin()).toHaveValue('3')
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe('commit', () => {
    it('clamps the value on blur', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" max={10} min={1} onValueChange={onValueChange} />)
      await userEvent.type(spin(), '25')
      await userEvent.tab()
      expect(spin()).toHaveValue('10')
      expect(onValueChange).toHaveBeenLastCalledWith(10)
    })

    it('raises a value under the minimum on blur', async () => {
      render(<NumberInput aria-label="Quantity" max={10} min={5} />)
      await userEvent.type(spin(), '2')
      await userEvent.tab()
      expect(spin()).toHaveValue('5')
    })

    it('rounds to the precision on blur', async () => {
      render(<NumberInput aria-label="Quantity" precision={2} />)
      await userEvent.type(spin(), '1.2345')
      await userEvent.tab()
      expect(spin()).toHaveValue('1.23')
    })

    it('pads the value to the precision', async () => {
      render(<NumberInput aria-label="Quantity" precision={2} />)
      await userEvent.type(spin(), '7')
      await userEvent.tab()
      expect(spin()).toHaveValue('7.00')
    })

    it('clears a text that is not a number on blur', async () => {
      render(<NumberInput aria-label="Quantity" />)
      await userEvent.type(spin(), '-')
      await userEvent.tab()
      expect(spin()).toHaveValue('')
    })

    it('commits with Enter', async () => {
      render(<NumberInput aria-label="Quantity" max={10} />)
      await userEvent.type(spin(), '25{Enter}')
      expect(spin()).toHaveValue('10')
    })

    it('calls the onBlur of the user', async () => {
      const onBlur = vi.fn()
      render(<NumberInput aria-label="Quantity" onBlur={onBlur} />)
      await userEvent.click(spin())
      await userEvent.tab()
      expect(onBlur).toHaveBeenCalled()
    })
  })

  describe('keyboard', () => {
    it('steps with the arrows', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}')
      expect(spin()).toHaveValue('6')
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      expect(spin()).toHaveValue('4')
    })

    it('steps by the step', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={0} step={5} />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}')
      expect(spin()).toHaveValue('5')
    })

    it('does not accumulate floating point noise', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={0} step={0.1} />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}')
      expect(spin()).toHaveValue('0.3')
    })

    it('takes a large step with PageUp and PageDown', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={50} />)
      spin().focus()
      await userEvent.keyboard('{PageUp}')
      expect(spin()).toHaveValue('60')
      await userEvent.keyboard('{PageDown}{PageDown}')
      expect(spin()).toHaveValue('40')
    })

    it('uses the large step of the props', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={0} largeStep={25} />)
      spin().focus()
      await userEvent.keyboard('{PageUp}')
      expect(spin()).toHaveValue('25')
    })

    it('goes to the limits with Home and End', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} max={10} min={1} />)
      spin().focus()
      await userEvent.keyboard('{End}')
      expect(spin()).toHaveValue('10')
      await userEvent.keyboard('{Home}')
      expect(spin()).toHaveValue('1')
    })

    it('ignores Home and End without limits', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} />)
      spin().focus()
      await userEvent.keyboard('{End}{Home}')
      expect(spin()).toHaveValue('5')
    })

    it('leaves Home and End to the caret with jumpKeys off', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} jumpKeys={false} max={10} min={1} />)
      spin().focus()
      expect(fireEvent.keyDown(spin(), { key: 'End' })).toBe(true)
      expect(fireEvent.keyDown(spin(), { key: 'Home' })).toBe(true)
      expect(spin()).toHaveValue('5')
      await userEvent.keyboard('{ArrowUp}')
      expect(spin()).toHaveValue('6')
    })

    it('starts from zero when it is empty', async () => {
      render(<NumberInput aria-label="Quantity" />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}')
      expect(spin()).toHaveValue('1')
    })

    it('starts from the minimum when it is empty', async () => {
      render(<NumberInput aria-label="Quantity" min={5} />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}')
      expect(spin()).toHaveValue('5')
    })

    it('stops at the limits', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={9} max={10} min={0} />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}{ArrowUp}')
      expect(spin()).toHaveValue('10')
      await userEvent.keyboard('{PageDown}{PageDown}')
      expect(spin()).toHaveValue('0')
    })

    it('does not step when it is read only', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} readOnly />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}{Home}')
      expect(spin()).toHaveValue('5')
    })

    it('tells a screen reader that it is read only', () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} readOnly />)
      expect(spin()).toHaveAttribute('aria-readonly', 'true')
    })

    it('ignores the other keys', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} />)
      spin().focus()
      await userEvent.keyboard('{ArrowLeft}')
      expect(spin()).toHaveValue('5')
    })
  })

  describe('steppers', () => {
    it('has an increase and a decrease button out of the tab order', () => {
      render(<NumberInput aria-label="Quantity" />)
      expect(up()).toHaveAttribute('tabindex', '-1')
      expect(down()).toHaveAttribute('tabindex', '-1')
    })

    it('steps with a click', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} />)
      await userEvent.click(up())
      expect(spin()).toHaveValue('6')
      await userEvent.click(down())
      await userEvent.click(down())
      expect(spin()).toHaveValue('4')
    })

    it('gives the focus to the input', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} />)
      await userEvent.click(up())
      expect(spin()).toHaveFocus()
    })

    it('steps with the keyboard when a button has the focus', () => {
      render(<NumberInput aria-label="Quantity" defaultValue={5} />)
      fireEvent.click(up(), { detail: 0 })
      expect(spin()).toHaveValue('6')
    })

    it('disables a button at its limit', () => {
      const { rerender } = render(<NumberInput aria-label="Quantity" defaultValue={10} max={10} />)
      expect(up()).toBeDisabled()
      expect(down()).toBeEnabled()
      rerender(<NumberInput aria-label="Quantity" defaultValue={10} min={10} />)
      expect(down()).toBeDisabled()
      expect(up()).toBeEnabled()
    })

    it('disables both when the input is disabled or read only', () => {
      const { rerender } = render(<NumberInput aria-label="Quantity" disabled />)
      expect(up()).toBeDisabled()
      expect(down()).toBeDisabled()
      rerender(<NumberInput aria-label="Quantity" readOnly />)
      expect(up()).toBeDisabled()
    })

    it('can be removed', () => {
      render(<NumberInput aria-label="Quantity" steppers={false} />)
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    it('takes the labels of the buttons from the LocaleProvider', () => {
      render(
        <LocaleProvider messages={{ numberInput: { decrement: 'Menos', increment: 'Más' } }}>
          <NumberInput aria-label="Quantity" />
        </LocaleProvider>,
      )
      expect(screen.getByRole('button', { name: 'Más' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Menos' })).toBeInTheDocument()
    })

    describe('holding a button', () => {
      beforeEach(() => vi.useFakeTimers())
      afterEach(() => vi.useRealTimers())

      it('repeats while the pointer is down', () => {
        render(<NumberInput aria-label="Quantity" defaultValue={0} />)
        fireEvent.pointerDown(up(), { button: 0 })
        expect(spin()).toHaveValue('1')
        act(() => {
          vi.advanceTimersByTime(400)
        })
        for (let tick = 0; tick < 3; tick += 1) {
          act(() => {
            vi.advanceTimersByTime(60)
          })
        }
        expect(spin()).toHaveValue('4')
        fireEvent.pointerUp(up())
        act(() => {
          vi.advanceTimersByTime(500)
        })
        expect(spin()).toHaveValue('4')
      })

      it('stops when the pointer leaves the button', () => {
        render(<NumberInput aria-label="Quantity" defaultValue={0} />)
        fireEvent.pointerDown(down(), { button: 0 })
        fireEvent.pointerLeave(down())
        act(() => {
          vi.advanceTimersByTime(1000)
        })
        expect(spin()).toHaveValue('-1')
      })

      it('stops when the pointer is released anywhere', () => {
        render(<NumberInput aria-label="Quantity" defaultValue={0} />)
        fireEvent.pointerDown(up(), { button: 0 })
        fireEvent.pointerUp(window)
        act(() => {
          vi.advanceTimersByTime(1000)
        })
        expect(spin()).toHaveValue('1')
      })

      it('stops when the pointer is cancelled', () => {
        render(<NumberInput aria-label="Quantity" defaultValue={0} />)
        fireEvent.pointerDown(up(), { button: 0 })
        fireEvent.pointerCancel(up())
        act(() => {
          vi.advanceTimersByTime(1000)
        })
        expect(spin()).toHaveValue('1')
      })

      it('stops at the limit', () => {
        render(<NumberInput aria-label="Quantity" defaultValue={8} max={10} />)
        fireEvent.pointerDown(up(), { button: 0 })
        act(() => {
          vi.advanceTimersByTime(2000)
        })
        expect(spin()).toHaveValue('10')
        expect(up()).toBeDisabled()
      })

      it('ignores a secondary button', () => {
        render(<NumberInput aria-label="Quantity" defaultValue={0} />)
        fireEvent.pointerDown(up(), { button: 2 })
        expect(spin()).toHaveValue('0')
      })

      it('stops when it unmounts', () => {
        const { unmount } = render(<NumberInput aria-label="Quantity" defaultValue={0} />)
        fireEvent.pointerDown(up(), { button: 0 })
        unmount()
        act(() => {
          vi.advanceTimersByTime(1000)
        })
        expect(vi.getTimerCount()).toBe(0)
      })
    })
  })

  describe('value', () => {
    it('follows the value when it is controlled', async () => {
      render(<Controlled aria-label="Quantity" />)
      expect(spin()).toHaveValue('5')
      await userEvent.click(up())
      expect(spin()).toHaveValue('6')
      expect(screen.getByRole('status')).toHaveTextContent('6')
    })

    it('shows empty when the controlled value is null', async () => {
      render(<Controlled aria-label="Quantity" />)
      await userEvent.clear(spin())
      expect(screen.getByRole('status')).toHaveTextContent('empty')
      expect(spin()).toHaveValue('')
    })

    it('does not change by itself when it is controlled', async () => {
      const onValueChange = vi.fn()
      render(<NumberInput aria-label="Quantity" onValueChange={onValueChange} value={5} />)
      await userEvent.click(up())
      expect(onValueChange).toHaveBeenCalledWith(6)
      expect(spin()).toHaveValue('5')
    })

    it('shows a new controlled value over what is being typed', () => {
      const { rerender } = render(<NumberInput aria-label="Quantity" value={5} />)
      fireEvent.change(spin(), { target: { value: '7' } })
      rerender(<NumberInput aria-label="Quantity" value={9} />)
      expect(spin()).toHaveValue('9')
    })
  })

  describe('a controlled value that the parent does not take', () => {
    function Stock({ accept }: Readonly<{ accept: (value: number | null) => number | null | false }>) {
      const [value, setValue] = useState<number | null>(5)
      return (
        <>
          <NumberInput
            aria-label="Quantity"
            onValueChange={(next) => {
              const result = accept(next)
              if (result !== false) setValue(result)
            }}
            value={value}
          />
          <button type="button">Other</button>
        </>
      )
    }

    it('lets a field that cannot be empty be emptied and rewritten while it has focus', async () => {
      render(<Stock accept={(next) => (next === null ? false : next)} />)
      await userEvent.clear(spin())
      expect(spin()).toHaveValue('')
      await userEvent.type(spin(), '8')
      expect(spin()).toHaveValue('8')
    })

    it('goes back to the value of the parent when the field loses focus', async () => {
      render(<Stock accept={() => false} />)
      await userEvent.clear(spin())
      await userEvent.type(spin(), '7')
      expect(spin()).toHaveValue('7')
      await userEvent.click(screen.getByRole('button', { name: 'Other' }))
      expect(spin()).toHaveValue('5')
    })

    it('goes back to the value of the parent on Enter', async () => {
      render(<Stock accept={() => false} />)
      await userEvent.clear(spin())
      await userEvent.type(spin(), '7{Enter}')
      expect(spin()).toHaveValue('5')
    })

    it('keeps the aria value on the number of the parent while the text differs', async () => {
      render(<Stock accept={() => false} />)
      await userEvent.clear(spin())
      expect(spin()).toHaveAttribute('aria-valuenow', '5')
    })

    it('shows the number the parent gives instead when it changes what was typed', async () => {
      render(<Stock accept={(next) => (next === null ? null : Math.min(next, 10))} />)
      await userEvent.clear(spin())
      await userEvent.type(spin(), '12')
      expect(spin()).toHaveValue('10')
    })

    it('does not bring back a draft after the parent set another number', () => {
      const { rerender } = render(<NumberInput aria-label="Quantity" value={5} />)
      fireEvent.change(spin(), { target: { value: '7' } })
      expect(spin()).toHaveValue('7')
      rerender(<NumberInput aria-label="Quantity" value={9} />)
      rerender(<NumberInput aria-label="Quantity" value={5} />)
      expect(spin()).toHaveValue('5')
    })
  })

  describe('formatValue and parseValue', () => {
    const money = (value: number): string => `$${value.toFixed(2)}`
    const read = (text: string): number | null => {
      const parsed = Number(text.replace('$', ''))
      return Number.isNaN(parsed) || text.trim() === '' ? null : parsed
    }

    it('shows the formatted value and exposes it as the value text', () => {
      render(<NumberInput aria-label="Price" defaultValue={5} formatValue={money} />)
      expect(spin()).toHaveValue('$5.00')
      expect(spin()).toHaveAttribute('aria-valuetext', '$5.00')
      expect(spin()).toHaveAttribute('aria-valuenow', '5')
    })

    it('parses what the user types with parseValue', async () => {
      const onValueChange = vi.fn()
      render(
        <NumberInput
          aria-label="Price"
          formatValue={money}
          onValueChange={onValueChange}
          parseValue={read}
        />,
      )
      await userEvent.type(spin(), '$12')
      expect(onValueChange).toHaveBeenLastCalledWith(12)
      await userEvent.tab()
      expect(spin()).toHaveValue('$12.00')
    })

    it('has no value text without a format', () => {
      render(<NumberInput aria-label="Price" defaultValue={5} />)
      expect(spin()).not.toHaveAttribute('aria-valuetext')
    })
  })

  describe('locale', () => {
    it('writes the decimal separator of the locale, and keeps a plain number in the form', () => {
      render(
        <NumberInput aria-label="Price" defaultValue={1.5} locale="es" name="price" precision={2} />,
      )
      expect(spin()).toHaveValue('1,50')
      expect(document.querySelector('input[name="price"]')).toHaveValue('1.5')
    })

    it('reads a typed number with a dot or a comma in any locale', async () => {
      render(<NumberInput aria-label="Price" locale="es" />)
      await userEvent.type(spin(), '2.5')
      await userEvent.tab()
      expect(spin()).toHaveValue('2,5')
    })

    it('takes the locale of the provider, and the prop wins over it', () => {
      render(
        <LocaleProvider locale="de">
          <NumberInput aria-label="Provided" defaultValue={1.5} />
          <NumberInput aria-label="Own" defaultValue={1.5} locale="en" />
        </LocaleProvider>,
      )
      expect(screen.getByRole('spinbutton', { name: 'Provided' })).toHaveValue('1,5')
      expect(screen.getByRole('spinbutton', { name: 'Own' })).toHaveValue('1.5')
    })

    it('keeps Latin digits in a locale that writes other ones, so the number stays editable', async () => {
      render(<NumberInput aria-label="Price" defaultValue={1.5} locale="ar-EG" />)
      expect(spin()).toHaveValue('1.5')
      await userEvent.type(spin(), '5')
      await userEvent.tab()
      expect(spin()).toHaveValue('1.55')
    })

    it('shows the plain number, with no grouping, in the default locale', () => {
      render(<NumberInput aria-label="Big" defaultValue={1234567.25} />)
      expect(spin()).toHaveValue('1234567.25')
    })

    it('lets a format of your own win over the locale', () => {
      render(
        <NumberInput aria-label="Price" defaultValue={1.5} formatValue={(n) => `$${n}`} locale="es" />,
      )
      expect(spin()).toHaveValue('$1.5')
    })
  })

  describe('forms', () => {
    it('submits the number with a hidden input, not the formatted text', () => {
      const { container } = render(
        <NumberInput aria-label="Price" defaultValue={5} formatValue={(n) => `$${n}`} name="price" />,
      )
      const hidden = container.querySelector('input[type="hidden"]')
      expect(hidden).toHaveAttribute('name', 'price')
      expect(hidden).toHaveValue('5')
      expect(spin()).not.toHaveAttribute('name')
    })

    it('submits an empty value when it is empty', () => {
      const { container } = render(<NumberInput aria-label="Price" name="price" />)
      expect(container.querySelector('input[type="hidden"]')).toHaveValue('')
    })

    it('has no hidden input without a name', () => {
      const { container } = render(<NumberInput aria-label="Price" />)
      expect(container.querySelector('input[type="hidden"]')).toBeNull()
    })

    it('composes with Field', () => {
      render(
        <Field helperText="Between 1 and 10" invalid errorText="Too many" label="Quantity" required>
          <NumberInput />
        </Field>,
      )
      const field = screen.getByLabelText(/Quantity/)
      expect(field).toBe(spin())
      expect(field).toBeRequired()
      expect(field).toHaveAttribute('aria-invalid', 'true')
      expect(field.getAttribute('aria-describedby')).toContain('error')
    })
  })

  describe('unstyled', () => {
    it('drops every Loica class and keeps the one of the root', () => {
      const { container } = render(
        <NumberInput aria-label="Quantity" className="root" variant="unstyled" />,
      )
      expect(container.firstChild).toHaveAttribute('class', 'root')
      expect(spin()).not.toHaveAttribute('class')
      expect(up()).not.toHaveAttribute('class')
      expect(down()).not.toHaveAttribute('class')
    })

    it('has no class at all without any', () => {
      const { container } = render(<NumberInput aria-label="Quantity" variant="unstyled" />)
      expect(container.firstChild).not.toHaveAttribute('class')
      expect(spin()).not.toHaveAttribute('class')
      expect(up()).not.toHaveAttribute('class')
    })

    it('has the Loica classes on the field and the buttons in the other variants', () => {
      render(<NumberInput aria-label="Quantity" />)
      expect(spin()).toHaveClass('input')
      expect(up()).toHaveClass('stepper')
      expect(down()).toHaveClass('stepper')
    })
  })

  describe('inner elements', () => {
    const control = (container: HTMLElement): HTMLElement =>
      container.querySelector<HTMLElement>('[data-loica-numberinput-control]') as HTMLElement

    it('renders the decrease button, the field and the increase button, in that order', () => {
      const { container } = render(<NumberInput aria-label="Quantity" defaultValue={2} />)
      const names = Array.from(control(container).children).map(
        (child) => child.getAttribute('role') ?? child.getAttribute('aria-label'),
      )
      expect(names).toEqual(['Decrease', 'spinbutton', 'Increase'])
    })

    it('has no buttons without steppers', () => {
      render(<NumberInput aria-label="Quantity" steppers={false} />)
      expect(screen.queryByRole('button')).toBeNull()
    })

    it('steps and clamps with the buttons', async () => {
      render(<NumberInput aria-label="Quantity" defaultValue={1} max={2} min={0} step={1} />)
      await userEvent.click(up())
      expect(spin()).toHaveValue('2')
      expect(up()).toBeDisabled()
      await userEvent.click(down())
      expect(spin()).toHaveValue('1')
    })

    it('disables the button of the limit that was reached', () => {
      const { unmount } = render(<NumberInput aria-label="Quantity" defaultValue={0} min={0} />)
      expect(down()).toBeDisabled()
      expect(up()).toBeEnabled()
      unmount()
      render(<NumberInput aria-label="Quantity" defaultValue={5} max={5} min={0} />)
      expect(up()).toBeDisabled()
    })

    it('repeats while a button is held', () => {
      vi.useFakeTimers()
      render(<NumberInput aria-label="Quantity" defaultValue={0} />)
      fireEvent.pointerDown(up(), { button: 0 })
      act(() => {
        vi.advanceTimersByTime(400)
      })
      for (let tick = 0; tick < 2; tick += 1) {
        act(() => {
          vi.advanceTimersByTime(60)
        })
      }
      expect(spin()).toHaveValue('3')
      fireEvent.pointerUp(up())
      vi.useRealTimers()
    })

    it('gives the focus to the field when a button is used', async () => {
      render(<NumberInput aria-label="Quantity" />)
      await userEvent.click(up())
      expect(spin()).toHaveFocus()
    })

    it('names the buttons with the texts of the LocaleProvider', () => {
      render(
        <LocaleProvider messages={{ numberInput: { decrement: 'Menos', increment: 'Más' } }}>
          <NumberInput aria-label="Quantity" />
        </LocaleProvider>,
      )
      expect(screen.getByRole('button', { name: 'Menos' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Más' })).toBeInTheDocument()
    })

    it('sends the ref and the native attributes to the field', () => {
      const ref = createRef<HTMLInputElement>()
      render(
        <NumberInput
          aria-label="Quantity"
          id="root"
          placeholder="0"
          ref={ref}
          title="Qty"
        />,
      )
      expect(ref.current).toBe(spin())
      expect(spin()).toHaveAttribute('id', 'root')
      expect(spin()).toHaveAttribute('placeholder', '0')
      expect(spin()).toHaveAttribute('title', 'Qty')
    })

    it('calls the onBlur of the user after committing the value', async () => {
      const onBlur = vi.fn()
      render(<NumberInput aria-label="Quantity" max={5} onBlur={onBlur} />)
      await userEvent.type(spin(), '9')
      await userEvent.tab()
      expect(spin()).toHaveValue('5')
      expect(onBlur).toHaveBeenCalledTimes(1)
    })

    it('runs the onKeyDown of the user first and lets it stop the stepping', async () => {
      const onKeyDown = vi.fn((event) => {
        if (event.key === 'ArrowDown') event.preventDefault()
      })
      render(<NumberInput aria-label="Quantity" defaultValue={3} onKeyDown={onKeyDown} />)
      spin().focus()
      await userEvent.keyboard('{ArrowUp}')
      expect(spin()).toHaveValue('4')
      await userEvent.keyboard('{ArrowDown}')
      expect(spin()).toHaveValue('4')
      expect(onKeyDown).toHaveBeenCalledTimes(2)
    })

    it('exposes the elements and the state as attributes', () => {
      const { container, rerender } = render(<NumberInput aria-label="Quantity" />)
      expect(control(container)).toHaveAttribute('data-loica-numberinput-control')
      expect(spin()).toHaveAttribute('data-loica-numberinput-field')
      expect(up()).toHaveAttribute('data-loica-numberinput-stepper', 'increment')
      expect(down()).toHaveAttribute('data-loica-numberinput-stepper', 'decrement')
      expect(spin()).not.toHaveAttribute('data-disabled')
      expect(spin()).not.toHaveAttribute('data-invalid')
      rerender(<NumberInput aria-invalid aria-label="Quantity" disabled />)
      for (const element of [control(container), spin(), up(), down()]) {
        expect(element).toHaveAttribute('data-disabled')
      }
      expect(control(container)).toHaveAttribute('data-invalid')
      expect(spin()).toHaveAttribute('data-invalid')
    })

    it('puts the hidden input with the plain number after the buttons', () => {
      const { container } = render(
        <NumberInput aria-label="Quantity" defaultValue={7} name="qty" />,
      )
      const hidden = container.querySelector('[data-loica-numberinput-hidden]')
      expect(hidden).toHaveAttribute('name', 'qty')
      expect(hidden).toHaveValue('7')
      expect(control(container).lastElementChild).toBe(hidden)
    })
  })
})
