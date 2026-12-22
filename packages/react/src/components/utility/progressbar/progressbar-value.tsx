'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useProgressBarContext } from './progressbar-context'
import styles from './progressbar.module.css'
import { Styles } from '../../../overlay/styles'

type ProgressBarValueRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type ProgressBarValueProps = Omit<ComponentProps, 'index'> &
  ProgressBarValueRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The text with the value, for the eyes only. Without children it shows the result of
 * `formatValue`, and nothing while the bar is indeterminate.
 */
export function ProgressBarValue({
  children,
  className,
  ref,
  style,
}: ProgressBarValueProps): ReactNode {
  const { current, formatValue, indeterminate, isStyled, total } =
    useProgressBarContext('ProgressBarValue')
  const content = children ?? (indeterminate ? null : formatValue(current, total))
  if (content === null)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.value, className)}
        data-loica-progressbar-value=""
        ref={ref}
        style={style}
      >
        {content}
      </span>
    </>
  )
}
