'use client'

import type { ButtonHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useContext } from 'react'
import { ClockIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { InputSlot } from '../input/input-layout'
import { PickerTrigger } from '../shared/picker-trigger'
import { useTimePickerContext } from './timepicker-context'
import { TimePickerInputContext } from './timepicker-input-context'

export interface TimePickerTriggerOwnProps {
  /** Another icon for the button. */
  children?: ReactNode
  /**
   * Which side of the field the button goes on.
   *
   * @default 'after'
   */
  position?: 'after' | 'before'
}

type TimePickerTriggerRootAttributes = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'disabled' | 'id' | 'title'
>

export type TimePickerTriggerProps = Omit<ComponentProps, 'index'> &
  TimePickerTriggerRootAttributes &
  TimePickerTriggerOwnProps &
  RefAttributes<HTMLButtonElement>

/**
 * The button that opens and closes the panel. It is disabled with its `TimePickerInput`, or on its
 * own.
 */
export function TimePickerTrigger({
  'aria-label': ariaLabel,
  children,
  className,
  disabled,
  id,
  position = 'after',
  ref,
  style,
  title,
}: TimePickerTriggerProps): ReactNode {
  const { icon, labels, open, panelId, toggle, variant } = useTimePickerContext('TimePickerTrigger')
  const input = useContext(TimePickerInputContext)
  const blocked = disabled ?? Boolean(input?.blocked)

  return (
    <InputSlot isStyled={variant !== 'unstyled'} kind="element" position={position}>
      <PickerTrigger
        className={className}
        controls={panelId}
        data-loica-timepicker-trigger=""
        disabled={blocked}
        icon={children ?? icon ?? <ClockIcon />}
        id={id}
        label={ariaLabel ?? labels.openTimePicker}
        onClick={toggle}
        open={open}
        ref={ref}
        style={style}
        title={title}
        unstyled={variant === 'unstyled'}
      />
    </InputSlot>
  )
}
