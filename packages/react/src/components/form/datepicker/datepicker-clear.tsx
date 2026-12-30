'use client'

import type { ForwardedRef, ReactNode } from 'react'
import { forwardRef } from 'react'
import { OverlayClose, type OverlayCloseProps } from '../../../overlay/overlay-close'
import { InputSlot } from '../input/input-layout'
import { useDatePickerContext } from './datepicker-context'
import { useDatePickerInputContext } from './datepicker-input-context'
import styles from './datepicker.module.css'

export type DatePickerClearProps = OverlayCloseProps

/**
 * The button that clears the value, inside a `DatePickerInput`. It renders nothing when the
 * `DatePicker` is not `clearable`, has no value, or its field is disabled or read-only. Its name is the
 * `datePicker.clear` text of the `LocaleProvider` unless you give it a `label`, and an element given as
 * `children`, such as a `Button`, becomes the button.
 *
 * @since 1.12
 */
export const DatePickerClear = forwardRef<HTMLElement, DatePickerClearProps>(
  ({ label, ...props }: DatePickerClearProps, ref: ForwardedRef<HTMLElement>): ReactNode => {
    const { labels, variant } = useDatePickerContext('DatePickerClear')
    const { canClear, onClear } = useDatePickerInputContext('DatePickerClear')
    if (!canClear) return null

    const isStyled = variant !== 'unstyled'

    return (
      <InputSlot
        className={isStyled ? styles.clearSlot : undefined}
        isStyled={isStyled}
        kind="element"
        position="after"
      >
        <OverlayClose
          {...props}
          closeClassName={isStyled ? styles.clear : undefined}
          data-loica-datepicker-clear=""
          label={label ?? labels.clear}
          onClose={onClear}
          ref={ref}
        />
      </InputSlot>
    )
  },
)

DatePickerClear.displayName = 'DatePickerClear'
