'use client'

import type { ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useTimeColumnContext } from './time-column-context'
import { useTimePickerContext } from './timepicker-context'
import styles from './timepicker.module.css'
import { Styles } from '../../../overlay/styles'

export interface TimePickerOptionData<T extends number | string = number | string> {
  label: string
  value: T
}

export interface TimePickerOptionOwnProps {
  /** What it shows instead of the label of the option. */
  children?: ReactNode
  /** The option it shows: its `value` and its `label`. */
  option: TimePickerOptionData
}

export type TimePickerOptionProps = Omit<ComponentProps, 'index'> &
  TimePickerOptionOwnProps &
  RefAttributes<HTMLButtonElement>

/** One option of a list. It carries the selection and the keyboard model of the list. */
export function TimePickerOption({
  children,
  className,
  option,
  ref,
  style,
}: TimePickerOptionProps): ReactNode {
  const { variant } = useTimePickerContext('TimePickerOption')
  const column = useTimeColumnContext('TimePickerOption')
  const selected = column.isSelected(option.value)

  return (
    <>
      <Styles of={styles} />
      <button
        aria-selected={selected}
        className={joinClasses(
          variant !== 'unstyled' && styles.option,
          variant !== 'unstyled' && selected && styles.selected,
          className,
        )}
        data-loica-timepicker-option=""
        data-selected={selected ? '' : undefined}
        onClick={() => {
          column.select(option.value)
        }}
        onFocus={() => {
          column.onFocus(option.value)
        }}
        onKeyDown={column.onKeyDown}
        ref={ref}
        role="option"
        style={style}
        tabIndex={column.isTabStop(option.value) ? 0 : -1}
        type="button"
      >
        {children ?? option.label}
      </button>
    </>
  )
}
