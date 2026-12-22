'use client'

import type { ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useProgressBarContext } from './progressbar-context'
import styles from './progressbar.module.css'
import { Styles } from '../../../overlay/styles'

export type ProgressBarIndicatorProps = Omit<ComponentProps, 'index'> &
  RefAttributes<HTMLDivElement>

/** The bar. Its width follows the value. */
export function ProgressBarIndicator({
  className,
  ref,
  style,
}: ProgressBarIndicatorProps): ReactNode {
  const { animated, indeterminate, isStyled, percent, variant } =
    useProgressBarContext('ProgressBarIndicator')
  const striped = isStyled && variant === 'striped'

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(
          isStyled && styles.indicator,
          striped && styles.striped,
          striped && animated && styles.animated,
          className,
        )}
        data-loica-progressbar-indicator=""
        ref={ref}
        style={indeterminate ? style : { inlineSize: `${percent}%`, ...style }}
      />
    </>
  )
}
