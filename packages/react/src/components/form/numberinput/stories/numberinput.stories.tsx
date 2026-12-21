import type { StoryObj, Meta } from '@storybook/react-vite'
import { useState } from 'react'
import { defaultTheme } from '../../../../theme'
import { Field } from '../../field'
import { NumberInput, numberFormat } from '..'

const colorSchemes = Object.keys(defaultTheme.colors)

const TAILWIND_CLASSES =
  'w-40 overflow-hidden rounded-lg border border-border bg-surface text-sm text-foreground focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-200 [&_[data-loica-numberinput-stepper]]:w-9 [&_[data-loica-numberinput-stepper]]:text-muted [&_[data-loica-numberinput-stepper]]:hover:bg-surface-muted [&_[data-loica-numberinput-stepper]]:disabled:opacity-40 [&_[data-loica-numberinput-field]]:w-full [&_[data-loica-numberinput-field]]:bg-transparent [&_[data-loica-numberinput-field]]:py-2 [&_[data-loica-numberinput-field]]:text-center [&_[data-loica-numberinput-field]]:outline-hidden'

const euros = (value: number): string =>
  new Intl.NumberFormat('en-US', { currency: 'EUR', style: 'currency' }).format(value)

const readEuros = (text: string): number | null => {
  const parsed = Number.parseFloat(text.replace(/[^\d.-]/g, ''))
  return Number.isNaN(parsed) ? null : parsed
}

/**
 * A field for a number, with buttons to add or subtract and the keyboard shortcuts of a spin button. Use it
 * for quantities, ages, prices, anything where the user types or nudges a number.
 *
 * It is a text input with `role="spinbutton"`, not `type="number"`: the native one lets the mouse wheel change the
 * value by accident, accepts `e` and has a different decimal separator in every browser. The input is controlled
 * by the component, so the text can be a partial number while the user types (`-`, `1.`), and the value is
 * clamped to `min`/`max` and rounded to `precision` when the field loses focus or the user presses
 * <kbd>Enter</kbd>.
 *
 * <kbd>↑</kbd> and <kbd>↓</kbd> add or subtract `step`, <kbd>PageUp</kbd> and <kbd>PageDown</kbd> a `largeStep`
 * (ten steps by default), and <kbd>Home</kbd> and <kbd>End</kbd> go to `min` and `max`, unless `jumpKeys` is `false`. The buttons are out of the
 * tab order, as the keyboard has its own shortcuts, and keep adding while they are held. The value is `null` when
 * the field is empty.
 *
 * The visible input shows the formatted number, so with a `name` the component submits the plain number in a hidden
 * input. It composes with `Field`.
 *
 * It renders the field between a decrease and an increase button, and `steppers={false}` leaves the buttons out. The
 * elements carry `data-loica-numberinput-field`, `data-loica-numberinput-stepper` (`increment` or `decrement`) and
 * `data-loica-numberinput-hidden`, so they can be styled from the NumberInput. The buttons are named by the
 * `numberInput` texts of the `LocaleProvider`. It takes the native attributes of an `<input>`, which go to the
 * field.
 *
 * **Width.** Like the `Input`, the control is never narrower than `--field-min-width`, which is `12rem` (or the width
 * of its parent, when that is smaller) unless you set it, so a `width` below that does nothing. To size it, set
 * `--field-min-width: 0` on it, or `min-w-0` with Tailwind, and then give it a `width`.
 */
export default {
  title: 'Components/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      toc: {
        title: 'On this page',
        disable: false,
      },
    },
    layout: 'centered',
  },
  argTypes: {
    className: { control: 'text' },
    style: { control: false },
    value: { control: false },
    defaultValue: { control: 'number' },
    onValueChange: { control: false },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    largeStep: { control: 'number' },
    precision: { control: 'number' },
    formatValue: { control: false },
    parseValue: { control: false },
    format: { control: false },
    parse: { control: false },
    steppers: { control: 'boolean' },
    colorScheme: { control: 'select', options: colorSchemes },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    shape: { control: 'radio', options: ['rounded', 'pill'] },
    variant: { control: 'radio', options: ['outline', 'filled', 'underline', 'unstyled'] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    placeholder: { control: 'text' },
    name: { control: 'text' },
    required: { control: 'boolean' },
    id: { control: false },
    title: { control: 'text' },
    onBlur: { control: false },
    onFocus: { control: false },
    'aria-label': { control: 'text' },
    'aria-labelledby': { control: false },
    'aria-describedby': { control: false },
    'aria-invalid': { control: 'boolean' },
  },
  args: {
    'aria-label': 'Quantity',
    defaultValue: 1,
    style: { width: '12rem' },
  },
} satisfies Meta<typeof NumberInput>

type Story = StoryObj<typeof NumberInput>

/**
 * This is the default NumberInput.
 */
export const Default: Story = {}

/**
 * Use the **variant** prop to pick how the field looks: `outline`, `filled` or `underline`, as in the `Input`.
 * `unstyled` drops the Loica styles so you can style it yourself.
 */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      <NumberInput aria-label="Outline" defaultValue={1} variant="outline" />
      <NumberInput aria-label="Filled" defaultValue={1} variant="filled" />
      <NumberInput aria-label="Underline" defaultValue={1} variant="underline" />
      <NumberInput aria-label="Unstyled" defaultValue={1} variant="unstyled" />
    </div>
  ),
}

/**
 * Use the **size** prop to change the size.
 */
export const Sizes: Story = {
  parameters: {
    docs: {
      source: {
        code: `<NumberInput aria-label="sm" defaultValue={1} size="sm" />
<NumberInput aria-label="md" defaultValue={1} size="md" />
<NumberInput aria-label="lg" defaultValue={1} size="lg" />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <NumberInput aria-label={size} defaultValue={1} key={size} size={size} />
      ))}
    </div>
  ),
}

/**
 * Every color of the theme in the default `outline` variant. The **colorScheme** sets the color of
 * the focus ring, in every variant.
 */
export const Colors: Story = {
  parameters: {
    docs: {
      source: {
        code: `<NumberInput aria-label="primary" colorScheme="primary" defaultValue={1} />
<NumberInput aria-label="success" colorScheme="success" defaultValue={1} />
<NumberInput aria-label="warning" colorScheme="warning" defaultValue={1} />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      {colorSchemes.map((scheme) => (
        <NumberInput
          aria-label={scheme}
          colorScheme={scheme as keyof typeof defaultTheme.colors}
          defaultValue={1}
          key={scheme}
        />
      ))}
    </div>
  ),
}

/**
 * Use the **shape** prop for rounded or pill corners.
 */
export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      <NumberInput aria-label="Rounded" defaultValue={1} shape="rounded" />
      <NumberInput aria-label="Pill" defaultValue={1} shape="pill" />
    </div>
  ),
}

/**
 * **min** and **max** limit the number: a value out of range is clamped when the field loses focus, and the
 * button at the limit is disabled. <kbd>Home</kbd> and <kbd>End</kbd> jump to the limits.
 */
export const Limits: Story = {
  args: { 'aria-label': 'Guests', defaultValue: 2, max: 10, min: 1 },
}

/**
 * In a field where the user types, <kbd>Home</kbd> and <kbd>End</kbd> may be expected to move the caret, not to jump
 * to `min` and `max`: a quantity whose `max` is the stock is one. Set **jumpKeys** to `false` and they do what they do
 * in any text field. The arrows and <kbd>PageUp</kbd> and <kbd>PageDown</kbd> keep working.
 */
export const Quantity: Story = {
  args: { 'aria-label': 'Quantity', defaultValue: 2, jumpKeys: false, max: 8, min: 1 },
}

/**
 * **step** is what the arrows and the buttons add, and **largeStep** what <kbd>PageUp</kbd> and
 * <kbd>PageDown</kbd> add. A decimal step doesn't pile up rounding errors: `0.1 + 0.2` is `0.3`.
 */
export const Steps: Story = {
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      <NumberInput aria-label="Step of 5" defaultValue={0} largeStep={25} step={5} />
      <NumberInput aria-label="Step of 0.1" defaultValue={0} max={1} min={0} step={0.1} />
    </div>
  ),
}

/**
 * **precision** is the number of decimals: what the user types is rounded to it and padded with zeros when the
 * field loses focus. `precision={0}` allows only whole numbers, and asks the phone for the numeric keyboard.
 */
export const Precision: Story = {
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      <NumberInput aria-label="Two decimals" defaultValue={9.5} precision={2} step={0.25} />
      <NumberInput aria-label="Whole numbers" defaultValue={3} precision={0} />
    </div>
  ),
}

/**
 * **formatValue** decides how the number looks when the field is not being edited, and **parseValue** reads it back. Use
 * them for a currency, a unit or the separators of a locale. The formatted text is exposed to screen readers as
 * `aria-valuetext`; the value is still the plain number.
 */
export const FormatAndParse: Story = {
  args: {
    'aria-label': 'Price',
    defaultValue: 1234.5,
    formatValue: euros,
    min: 0,
    parseValue: readEuros,
    step: 0.5,
    style: { width: '14rem' },
  },
}

/**
 * To write and read a number as a locale does, spread **numberFormat**(locale, options) on the NumberInput: it
 * gives the `formatValue` and the `parseValue` that is its inverse, so what the field shows can be typed back. The options
 * are those of `Intl.NumberFormat`: thousands separators, a currency, a percentage or a unit. Type the separators
 * of the locale: a dot is a thousands separator in `es` and `de`. The digits are always Latin, and an option that
 * can't be read back, such as `notation: 'compact'`, throws a `RangeError`.
 *
 * Create it outside the component, or with `useMemo`, so the field doesn't get a new `formatValue` on every render.
 *
 * **precision** works with it as the rule for the number: it rounds what the user types and asks for the numeric keyboard
 * when it is `0`, and the text stays the one the format writes. For zeros after the decimal separator, give the format
 * `minimumFractionDigits`. In a percentage `precision` counts the decimals of the number, so `precision={2}` keeps `0.26`
 * and the field shows `26 %`.
 */
export const LocaleFormat: Story = {
  render: () => (
    <div className="flex flex-col gap-3" style={{ width: '14rem' }}>
      <NumberInput
        {...numberFormat('es', { useGrouping: true })}
        aria-label="Amount in Spanish"
        defaultValue={1234567.5}
      />
      <NumberInput
        {...numberFormat('en', { currency: 'USD', style: 'currency' })}
        aria-label="Price in dollars"
        defaultValue={1234.5}
      />
      <NumberInput
        {...numberFormat('de', { style: 'percent' })}
        aria-label="Discount"
        defaultValue={0.25}
        step={0.01}
      />
    </div>
  ),
}

function ControlledNumberInput(): React.ReactNode {
  const [value, setValue] = useState<number | null>(3)
  return (
    <div className="flex flex-col items-start gap-3" style={{ width: '12rem' }}>
      <NumberInput aria-label="Quantity" max={10} min={0} onValueChange={setValue} value={value} />
      <p className="text-sm">Value: {value === null ? 'empty' : value}</p>
      <div className="flex gap-2">
        <button
          className="rounded-sm border border-gray-400 px-2 py-1 text-sm"
          onClick={() => setValue(0)}
          type="button"
        >
          Reset
        </button>
        <button
          className="rounded-sm border border-gray-400 px-2 py-1 text-sm"
          onClick={() => setValue(null)}
          type="button"
        >
          Clear
        </button>
      </div>
    </div>
  )
}

/**
 * Pass **value** and **onValueChange** to control the NumberInput. The value is a number, or `null` when the field
 * is empty. While the field has focus it shows what the user types even if the parent does not take it, so a
 * field that cannot be empty can still be emptied and rewritten, and it goes back to **value** when the field loses
 * focus or on <kbd>Enter</kbd>. A **value** the parent sets to another number wins at once, as the Reset button does.
 */
export const Controlled: Story = {
  render: () => <ControlledNumberInput />,
  parameters: {
    docs: {
      source: {
        code: `function Example() {
  const [value, setValue] = useState<number | null>(3)
  return (
    <div className="flex flex-col items-start gap-3" style={{ width: '12rem' }}>
      <NumberInput aria-label="Quantity" max={10} min={0} onValueChange={setValue} value={value} />
      <p className="text-sm">Value: {value === null ? 'empty' : value}</p>
      <div className="flex gap-2">
        <button onClick={() => setValue(0)} type="button">
          Reset
        </button>
        <button onClick={() => setValue(null)} type="button">
          Clear
        </button>
      </div>
    </div>
  )
}`,
      },
    },
  },
}

/**
 * A field can be disabled, read only or invalid. A read only field keeps its number readable and focusable but
 * can't be changed, and its buttons are disabled.
 */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4" style={{ width: '12rem' }}>
      <NumberInput aria-label="Disabled" defaultValue={4} disabled />
      <NumberInput aria-label="Read only" defaultValue={4} readOnly />
      <NumberInput aria-invalid aria-label="Invalid" defaultValue={400} max={10} />
    </div>
  ),
}

/**
 * With a **name** the NumberInput takes part in a form: the plain number is submitted in a hidden input, not the
 * formatted text, and an empty field submits an empty string. The visible input has no `name`.
 */
export const InAForm: Story = {
  render: () => (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const price = data.get('price')
        window.alert(`price = "${typeof price === 'string' ? price : ''}"`)
      }}
    >
      <NumberInput
        aria-label="Price"
        defaultValue={19.9}
        formatValue={euros}
        name="price"
        parseValue={readEuros}
        style={{ width: '12rem' }}
      />
      <button className="rounded-sm border border-gray-400 px-3 py-1 text-sm" type="submit">
        Send
      </button>
    </form>
  ),
}

function RequiredExample(): React.ReactNode {
  const [guests, setGuests] = useState<number | null>(null)

  return (
    <Field errorText="Enter at least one guest." invalid={guests === null || guests < 1} label="Guests" required>
      <NumberInput max={10} min={1} onValueChange={setGuests} value={guests} />
    </Field>
  )
}

/**
 * Wrap the NumberInput in a `Field` to give it a label, a helper text and an error message. The Field points its
 * label to the input and sets `disabled`, `readOnly`, `required` and `aria-invalid`. It does not validate: it shows
 * the error text while **invalid** is on, so tie it to your state and it clears when the user enters a number.
 */
export const WithField: Story = {
  parameters: {
    docs: {
      source: {
        code: `function Example() {
  const [guests, setGuests] = useState<number | null>(null)

  return (
    <div className="flex flex-col gap-6" style={{ width: '14rem' }}>
      <Field helperText="Between 1 and 10." label="Guests">
        <NumberInput defaultValue={2} max={10} min={1} />
      </Field>
      <Field errorText="Enter at least one guest." invalid={guests === null || guests < 1} label="Guests" required>
        <NumberInput max={10} min={1} onValueChange={setGuests} value={guests} />
      </Field>
    </div>
  )
}`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6" style={{ width: '14rem' }}>
      <Field helperText="Between 1 and 10." label="Guests">
        <NumberInput defaultValue={2} max={10} min={1} />
      </Field>
      <RequiredExample />
    </div>
  ),
}

/**
 * Some examples of NumberInput with Tailwind classes. With `variant="unstyled"` the Loica classes are gone and the
 * row of the buttons and the input stays. `className` styles the control, and the field and the buttons are styled
 * from it with their `data-loica-numberinput-*` attributes.
 */
export const Tailwind: Story = {
  parameters: {
    docs: {
      source: {
        code: `<NumberInput
  aria-label="Quantity"
  className="w-40 overflow-hidden rounded-lg border border-border bg-surface text-sm text-foreground focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-200 [&_[data-loica-numberinput-stepper]]:w-9 [&_[data-loica-numberinput-stepper]]:text-muted [&_[data-loica-numberinput-stepper]]:hover:bg-surface-muted [&_[data-loica-numberinput-stepper]]:disabled:opacity-40 [&_[data-loica-numberinput-field]]:w-full [&_[data-loica-numberinput-field]]:bg-transparent [&_[data-loica-numberinput-field]]:py-2 [&_[data-loica-numberinput-field]]:text-center [&_[data-loica-numberinput-field]]:outline-hidden"
  defaultValue={2}
  max={10}
  min={0}
  variant="unstyled"
/>`,
      },
    },
  },
  render: () => (
    <NumberInput
      aria-label="Quantity"
      className={TAILWIND_CLASSES}
      defaultValue={2}
      max={10}
      min={0}
      variant="unstyled"
    />
  ),
}

/**
 * Some examples of NumberInput with Bootstrap classes: `d-flex flex-nowrap`, `border` and `rounded-3` for the row, so
 * the buttons and the field stay on one line inside a box. Bootstrap has no way to reach the elements inside it, so
 * the buttons and the field keep the look of the browser; style them from your own CSS with the
 * `data-loica-numberinput-*` attributes.
 */
export const Bootstrap: Story = {
  parameters: {
    docs: {
      source: {
        code: `<NumberInput
  aria-label="Quantity"
  className="d-flex flex-nowrap align-items-center gap-2 border rounded-3 px-2 py-1"
  defaultValue={2}
  max={10}
  min={0}
  style={{ width: "10rem" }}
  variant="unstyled"
/>`,
      },
    },
  },
  render: () => (
    <NumberInput
      aria-label="Quantity"
      className="d-flex flex-nowrap align-items-center gap-2 border rounded-3 px-2 py-1"
      defaultValue={2}
      max={10}
      min={0}
      style={{ width: '10rem' }}
      variant="unstyled"
    />
  ),
}
