'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { useTourContext } from './tour-context'
import styles from './tour.module.css'
import { Styles } from '../../../overlay/styles'

export type TourTitleProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  RefAttributes<HTMLDivElement>

/**
 * The `title` of the step, which names the panel.
 * @since 1.4
 */
export function TourTitle({ className, ref, ...rest }: TourTitleProps): ReactNode {
  const { baseId, isStyled, step } = useTourContext('TourTitle')

  return (
    <>
      <Styles of={styles} />
      <div
        {...rest}
        className={joinClasses(isStyled && styles.title, className)}
        data-loica-tour-title=""
        id={`${baseId}-title`}
        ref={ref}
      >
        {step.title}
      </div>
    </>
  )
}
