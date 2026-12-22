'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { DatePickerPage } from './datepicker-page'
import { useDatePickerContext } from './datepicker-context'
import styles from './datepicker.module.css'
import { Styles } from '../../../overlay/styles'

export type DatePickerPagesProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLDivElement>, 'children'> &
  RefAttributes<HTMLDivElement>

/** Holds one `DatePickerPage`, or two in a range. */
export function DatePickerPages({
  children,
  className,
  ref,
  style,
}: DatePickerPagesProps): ReactNode {
  const { isRange, variant } = useDatePickerContext('DatePickerPages')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(
          variant !== 'unstyled' &&
            (isRange ? styles.calendarContainerDouble : styles.calendarContainer),
          className,
        )}
        data-range={isRange ? '' : undefined}
        data-loica-datepicker-pages=""
        ref={ref}
        style={style}
      >
        {children ?? (
          <>
            <DatePickerPage />
            {isRange ? <DatePickerPage second /> : null}
          </>
        )}
      </div>
    </>
  )
}
