'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { useTourContext } from './tour-context'
import styles from './tour.module.css'
import { Styles } from '../../../overlay/styles'

export type TourContentProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  RefAttributes<HTMLDivElement>

/**
 * The `content` of the step, which describes the panel. It renders nothing when the step has none.
 * @since 1.4
 */
export function TourContent({ className, ref, ...rest }: TourContentProps): ReactNode {
  const { baseId, isStyled, step } = useTourContext('TourContent')
  if (!step.content)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <div
        {...rest}
        className={joinClasses(isStyled && styles.content, className)}
        data-loica-tour-content=""
        id={`${baseId}-content`}
        ref={ref}
      >
        {step.content}
      </div>
    </>
  )
}
