'use client'

import type { ComponentPropsWithoutRef, CSSProperties, ForwardedRef, ReactNode } from 'react'
import { forwardRef, useId } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ColorScheme } from '../../../theme'
import { schemeVar } from '../../../theme'
import { Radio } from '../radio'
import { useRadioGroupContext } from '../radio/radio-group-context'
import styles from './radiocard.module.css'

export interface RadioCardOwnProps {
  /** What goes at the end of the card, such as a price or a badge. Screen readers read it after the description. */
  children?: ReactNode
  /** A longer explanation under the label. Screen readers read it as the description of the option. */
  description?: ReactNode
  /**
   * Disables this option.
   *
   * @default false
   */
  disabled?: boolean
  /** The title of the card, which is the accessible name of the option. */
  label: ReactNode
  /** Value of the option, which the `value` and `onValueChange` of the `RadioGroup` use. */
  value: string
}

export type RadioCardProps = Omit<ComponentPropsWithoutRef<'label'>, 'htmlFor'> & RadioCardOwnProps

const radioCardColorVars = (colorScheme: ColorScheme, style?: CSSProperties): CSSProperties =>
  ({
    '--radiocard-color': schemeVar(colorScheme, 'text'),
    '--radiocard-tint': schemeVar(colorScheme, 'tint'),
    '--radiocard-tint-text': schemeVar(colorScheme, 'tint-text'),
    ...style,
  }) as CSSProperties

/**
 * An option of a `RadioGroup` as a card: a label that holds the native radio, a title, a description and what you put
 * at the end. A click or a tap anywhere on it chooses it. Its `ref` goes to the native `<input>`.
 *
 * @since 1.12
 */
export const RadioCard = forwardRef<HTMLInputElement, RadioCardProps>(
  (
    {
      'aria-describedby': describedBy,
      children,
      className,
      description,
      disabled = false,
      label,
      style,
      value,
      ...rest
    }: RadioCardProps,
    ref: ForwardedRef<HTMLInputElement>,
  ) => {
    const group = useRadioGroupContext()
    if (!group) throw new Error('RadioCard must be used within a <RadioGroup>')

    const id = useId()
    const labelId = `${id}-label`
    const descriptionId = description ? `${id}-description` : undefined
    const endId = children ? `${id}-end` : undefined
    const { colorScheme = 'primary', invalid, readOnly, size = 'md', variant = 'solid' } = group
    const isStyled = variant !== 'unstyled'

    return (
      <label
        {...rest}
        className={joinClasses(
          isStyled && styles.radiocard,
          isStyled && styles[size],
          isStyled && styles[variant],
          className,
        )}
        data-checked={group.value === value ? '' : undefined}
        data-disabled={disabled || group.disabled ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-loica-radiocard=""
        data-readonly={readOnly ? '' : undefined}
        style={radioCardColorVars(invalid ? 'error' : colorScheme, style)}
      >
        <Radio
          aria-describedby={[descriptionId, endId, describedBy].filter(Boolean).join(' ') || undefined}
          aria-labelledby={labelId}
          disabled={disabled}
          ref={ref}
          value={value}
        />
        <span data-loica-radiocard-text="">
          <span data-loica-radiocard-label="" id={labelId}>
            {label}
          </span>
          {description ? (
            <span data-loica-radiocard-description="" id={descriptionId}>
              {description}
            </span>
          ) : null}
        </span>
        {children ? (
          <span data-loica-radiocard-end="" id={endId}>
            {children}
          </span>
        ) : null}
      </label>
    )
  },
)

RadioCard.displayName = 'RadioCard'
