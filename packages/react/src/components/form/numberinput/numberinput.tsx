'use client'

import type { ComponentPropsWithoutRef, CSSProperties, ForwardedRef, ReactNode, RefObject } from 'react'
import { forwardRef, useRef, useState } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { useFormReset } from '../../../overlay/use-form-reset'
import { useLabels, useResolvedLocale } from '../../../locale/locale-provider'
import type { ColorScheme, Shape, Size } from '../../../theme'
import { schemeVar } from '../../../theme'
import { NumberInputField } from './numberinput-field'
import { DEFAULT_LABELS } from './numberinput-labels'
import { NumberInputStepper } from './numberinput-stepper'
import styles from './numberinput.module.css'
import { useNumberInput } from './use-number-input'

export type { NumberInputLabels } from './numberinput-labels'

export type NumberInputVariant = 'outline' | 'filled' | 'underline' | 'unstyled'

export interface NumberInputOwnProps {
  /**
   * Color scheme for the focus ring, from the theme palette (custom schemes included).
   *
   * @default 'secondary'
   */
  colorScheme?: ColorScheme
  /** The number the field starts with, when it is not controlled. */
  defaultValue?: number | null
  /**
   * The old name of `formatValue`. It still works, and `formatValue` wins when both are set.
   *
   * @deprecated Use `formatValue`.
   */
  format?: (value: number) => string
  /**
   * How a number is shown when the field is not being edited: a currency, a unit, thousands separators. It is exposed to screen readers as `aria-valuetext`. For a locale, spread `numberFormat(locale, options)`, which gives a `formatValue` and the `parseValue` that reads it back.
   *
   * @since 1.6
   */
  formatValue?: (value: number) => string
  /**
   * Whether <kbd>Home</kbd> and <kbd>End</kbd> jump to `min` and `max`, as the spin button pattern of ARIA suggests. Turn it off in a field where they should move the caret, such as a quantity whose `max` is the stock.
   *
   * @default true
   * @since 1.7
   */
  jumpKeys?: boolean
  /**
   * BCP 47 tag (`es`, `es-AR`, `en-US`) that sets the decimal separator of the number the field shows, such as `1,5`, unless you give a `formatValue`. A typed number can use a dot or a comma either way. Falls back to the `locale` of the `LocaleProvider`, then to `en`.
   */
  locale?: string
  /** How much <kbd>PageUp</kbd> and <kbd>PageDown</kbd> add or subtract. Ten steps by default. */
  largeStep?: number
  /**
   * The highest number. A value over it is lowered to it on blur, and the increase button is disabled at it.
   */
  max?: number
  /**
   * The lowest number. A value under it is raised to it on blur, and the decrease button is disabled at it.
   */
  min?: number
  /**
   * Name of the field in a form. The plain number goes in a hidden input, an empty string when the field is empty, and the visible input has no name.
   */
  name?: string
  /**
   * Called with the new number, or `null` when the field is empty. It is called while the user types, with what was typed; the clamped and rounded number comes when the field is committed.
   */
  onValueChange?: (value: number | null) => void
  /**
   * The old name of `parseValue`. It still works, and `parseValue` wins when both are set.
   *
   * @deprecated Use `parseValue`.
   */
  parse?: (text: string) => number | null
  /**
   * Turns the text of the field into a number, or `null`. The default accepts a dot or a comma as the decimal separator. Use it with `formatValue` so what `formatValue` shows can be read back, or spread `numberFormat(locale, options)`, which gives both.
   *
   * @since 1.6
   */
  parseValue?: (text: string) => number | null
  /**
   * Decimals to keep in the number. A typed number is rounded to them on blur, and the default text is padded with zeros. Without it a typed number keeps its decimals, and a step keeps those of the step. `0` allows only whole numbers and asks for the numeric keyboard. It is the rule for the value, not for the text: with a `formatValue` (or `numberFormat`) the text is the one the format writes, so ask it for the zeros with `minimumFractionDigits`. It counts the decimals of the number, so in a percentage `precision={2}` keeps `0.26`, which the field shows as `26 %`.
   */
  precision?: number
  /**
   * Corners of the NumberInput.
   *
   * @default 'rounded'
   */
  shape?: Shape
  /**
   * Size of the NumberInput.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * How much the arrows and the buttons add or subtract.
   *
   * @default 1
   */
  step?: number
  /**
   * Shows the buttons to subtract and add. The keyboard keeps working without them.
   *
   * @default true
   */
  steppers?: boolean
  /**
   * The number, or `null` when it is empty. Makes the NumberInput controlled: pass `onValueChange` to update it. While the field has focus it keeps showing what the user types even if you do not take that number (an empty field you do not allow, a value you refuse), so it can be emptied and rewritten with no draft of your own; it goes back to `value` when the field loses focus or on <kbd>Enter</kbd>. A `value` you set to another number while the user types wins at once.
   */
  value?: number | null
  /**
   * Visual variant, the same as the `Input`. `unstyled` drops the Loica styles so you can bring your own; the row of the input and the buttons stays.
   *
   * @default 'outline'
   */
  variant?: NumberInputVariant
}

export type NumberInputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'children'
  | 'defaultValue'
  | 'max'
  | 'min'
  | 'name'
  | 'onChange'
  | 'role'
  | 'size'
  | 'step'
  | 'type'
  | 'value'
> &
  NumberInputOwnProps

const controlClasses = (
  className: string | undefined,
  disabled: boolean,
  invalid: boolean,
  shape: Shape,
  size: Size,
  variant: NumberInputVariant,
): string | undefined => {
  const isStyled = variant !== 'unstyled'
  return joinClasses(
    isStyled && styles.control,
    isStyled && styles[variant],
    isStyled && styles[size],
    isStyled && styles[shape],
    isStyled && invalid && styles.invalid,
    isStyled && disabled && styles.disabled,
    className,
  )
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      className,
      colorScheme = 'secondary',
      defaultValue,
      disabled = false,
      format,
      formatValue,
      jumpKeys = true,
      largeStep,
      locale,
      max,
      min,
      name,
      onValueChange,
      parse,
      parseValue,
      precision,
      readOnly = false,
      shape = 'rounded',
      size = 'md',
      step = 1,
      steppers = true,
      style,
      value,
      variant = 'outline',
      ...rest
    }: NumberInputProps,
    ref: ForwardedRef<HTMLInputElement>,
  ): ReactNode => {
    const inputRef: RefObject<HTMLInputElement | null> = useRef(null)
    const language = useResolvedLocale(locale)
    const number = useNumberInput({
      defaultValue,
      format: formatValue ?? format,
      jumpKeys,
      largeStep,
      locale: language,
      max,
      min,
      onValueChange,
      parse: parseValue ?? parse,
      precision,
      readOnly,
      step,
      value,
    })
    const [root, setRoot] = useState<HTMLDivElement | null>(null)
    useFormReset(root, number.reset)
    const isStyled = variant !== 'unstyled'
    const invalid = rest['aria-invalid'] === true || rest['aria-invalid'] === 'true'
    const text = useLabels('numberInput', DEFAULT_LABELS)
    const colorVars = {
      '--numberinput-color': schemeVar(colorScheme, 'text'),
      ...style,
    } as CSSProperties

    return (
      <div
        className={controlClasses(className, disabled, invalid, shape, size, variant)}
        data-disabled={disabled ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-loica-numberinput-control=""
        ref={setRoot}
        style={colorVars}
      >
        {steppers ? (
          <NumberInputStepper
            direction={-1}
            disabled={disabled}
            inputRef={inputRef}
            isStyled={isStyled}
            label={text.decrement}
            number={number}
          />
        ) : null}
        <NumberInputField
          {...rest}
          disabled={disabled}
          inputRef={inputRef}
          invalid={invalid}
          isStyled={isStyled}
          max={max}
          min={min}
          number={number}
          precision={precision}
          readOnly={readOnly}
          ref={ref}
        />
        {steppers ? (
          <NumberInputStepper
            direction={1}
            disabled={disabled}
            inputRef={inputRef}
            isStyled={isStyled}
            label={text.increment}
            number={number}
          />
        ) : null}
        {name ? (
          <input
            data-loica-numberinput-hidden=""
            name={name}
            type="hidden"
            value={number.value ?? ''}
          />
        ) : null}
      </div>
    )
  },
)

NumberInput.displayName = 'NumberInput'
