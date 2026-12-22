'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import { useProgressBarContext } from './progressbar-context'
import type { ProgressBarTrackAttributes } from './progressbar-context'
import { ProgressBarIndicator } from './progressbar-indicator'
import styles from './progressbar.module.css'
import { Styles } from '../../../overlay/styles'

type ProgressBarTrackRootAttributes = ProgressBarTrackAttributes &
  Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type ProgressBarTrackProps = Omit<ComponentProps, 'index'> &
  ProgressBarTrackRootAttributes &
  RefAttributes<HTMLDivElement>

/**
 * The element with `role="progressbar"` that holds the bar. It takes the `ref` and the
 * accessible name of the ProgressBar, and without children it renders a `ProgressBarIndicator`.
 */
export function ProgressBarTrack({
  children,
  className,
  ref,
  style,
  ...own
}: ProgressBarTrackProps): ReactNode {
  const context = useProgressBarContext('ProgressBarTrack')
  const { current, indeterminate, isStyled, shape, size, total, trackProps, valueText } = context
  const setRef = useMemo(() => mergeRefs(context.trackRef, ref), [context.trackRef, ref])

  return (
    <>
      <Styles of={styles} />
      <div
        {...trackProps}
        {...own}
        aria-valuemax={total}
        aria-valuemin={0}
        aria-valuenow={indeterminate ? undefined : current}
        aria-valuetext={indeterminate ? undefined : valueText}
        className={joinClasses(
          isStyled && styles.progressbar,
          isStyled && styles[size],
          isStyled && styles[shape],
          className,
        )}
        data-indeterminate={indeterminate ? '' : undefined}
        data-loica-progressbar-track=""
        ref={setRef}
        role="progressbar"
        style={style}
      >
        {children ?? <ProgressBarIndicator />}
      </div>
    </>
  )
}
