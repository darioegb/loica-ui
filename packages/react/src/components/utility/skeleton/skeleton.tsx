import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import styles from './skeleton.module.css'
import { Styles } from '../../../overlay/styles'

export type SkeletonShape = 'text' | 'rect' | 'circle'

export type SkeletonVariant = 'pulse' | 'wave' | 'unstyled'

export interface SkeletonOwnProps {
  /**
   * Height, in pixels as a number or with any CSS unit as a string. A text is one line tall, a
   * rect 6rem and a circle 3rem.
   */
  height?: number | string
  /**
   * How many lines of text to show. The last one is shorter. It only applies to the `text`
   * shape.
   * @default 1
   */
  lines?: number
  /**
   * What the Skeleton stands for: a line of `text`, a `rect` (an image or a card) or a `circle`
   * (an avatar).
   * @default 'text'
   */
  shape?: SkeletonShape
  /**
   * Animation. `pulse` fades it in and out, `wave` sweeps a light across it. `unstyled` drops
   * the Loica styles, the animation too, and keeps the structure so you can bring your own.
   * @default 'pulse'
   */
  variant?: SkeletonVariant
  /**
   * Width, in pixels as a number or with any CSS unit as a string. A text fills its container by
   * default, a circle is 3rem.
   */
  width?: number | string
}

export type SkeletonProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & SkeletonOwnProps

const toLength = (value: number | string | undefined): string | undefined =>
  typeof value === 'number' ? `${value}px` : value

export function Skeleton({
  className,
  height,
  lines = 1,
  ref,
  shape = 'text',
  style,
  variant = 'pulse',
  width,
  ...rest
}: SkeletonProps): ReactNode {
  const isStyled = variant !== 'unstyled'
  const count = shape === 'text' ? Math.max(1, Math.floor(lines)) : 1
  const look = (extra?: string): string | undefined =>
    joinClasses(isStyled && styles.skeleton, isStyled && styles[variant], extra)
  const box = {
    '--skeleton-height': toLength(height),
    '--skeleton-width': toLength(width),
    ...style,
  } as CSSProperties

  if (count > 1) {
    return (
      <>
        <Styles of={styles} />
        <div
          aria-hidden="true"
          className={joinClasses(
            isStyled && styles.lines,
            isStyled && styles[variant === 'wave' ? 'linesWave' : 'linesPulse'],
            className,
          )}
          data-loica-skeleton-lines=""
          data-shape={shape}
          ref={ref}
          style={box}
          {...rest}
        >
          {[...new Array(count).keys()].map((line) => (
            <span
              className={styles.line}
              data-loica-skeleton=""
              data-loica-skeleton-line=""
              key={line}
            />
          ))}
        </div>
      </>
    )
  }

  return (
    <>
      <Styles of={styles} />
      <div
        aria-hidden="true"
        className={look(joinClasses(isStyled && styles[shape], className))}
        data-loica-skeleton=""
        data-shape={shape}
        ref={ref}
        style={box}
        {...rest}
      />
    </>
  )
}
