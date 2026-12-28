'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { CalendarIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { InputSlot } from '../input/input-layout'
import { PickerTrigger } from '../shared/picker-trigger'
import { useDatePickerInputContext } from './datepicker-input-context'
import { useDatePickerContext } from './datepicker-context'

export interface DatePickerTriggerOwnProps {
  /**
   * Which side of the field the button goes on.
   *
   * @default 'after'
   */
  position?: 'after' | 'before'
}

export type DatePickerTriggerProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLButtonElement>, 'children'> &
  DatePickerTriggerOwnProps &
  RefAttributes<HTMLButtonElement>

/** The button that opens the calendar, inside a `DatePickerInput`. `children` replace the icon. */
export function DatePickerTrigger({
  children,
  className,
  position = 'after',
  ref,
  style,
}: DatePickerTriggerProps): ReactNode {
  const {
    calendarId,
    icon,
    labels,
    state: { modalOpen },
    variant,
  } = useDatePickerContext('DatePickerTrigger')
  const { disabled, onTriggerClick } = useDatePickerInputContext('DatePickerTrigger')

  return (
    <InputSlot isStyled={variant !== 'unstyled'} kind="element" position={position}>
      <PickerTrigger
        className={className}
        controls={calendarId}
        data-loica-datepicker-trigger=""
        disabled={disabled}
        icon={children ?? icon ?? <CalendarIcon />}
        label={labels.openCalendar}
        onClick={onTriggerClick}
        open={modalOpen}
        ref={ref}
        style={style}
        unstyled={variant === 'unstyled'}
      />
    </InputSlot>
  )
}
