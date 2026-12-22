'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { useTourContext } from './tour-context'
import styles from './tour.module.css'
import { Styles } from '../../../overlay/styles'

export type TourProgressProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  RefAttributes<HTMLSpanElement>

/**
 * The progress, such as `Step 2 of 5`, from the `progress` text of the `LocaleProvider`.
 * @since 1.4
 */
export function TourProgress({ className, ref, ...rest }: TourProgressProps): ReactNode {
  const { index, isStyled, labels, steps } = useTourContext('TourProgress')

  return (
    <>
      <Styles of={styles} />
      <span
        {...rest}
        className={joinClasses(isStyled && styles.progress, className)}
        data-loica-tour-progress=""
        ref={ref}
      >
        {labels.progress(index + 1, steps.length)}
      </span>
    </>
  )
}
