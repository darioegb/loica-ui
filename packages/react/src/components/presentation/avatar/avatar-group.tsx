'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { Children, useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ColorScheme, ComponentProps, Shape, Size } from '../../../theme'
import type { AvatarLabels, AvatarVariant } from './avatar'
import { AvatarGroupContext } from './avatar-context'
import { AvatarOverflow } from './avatar-overflow'
import styles from './avatar.module.css'
import { Styles } from '../../../overlay/styles'

/** The texts of an `AvatarGroup`: the status of its avatars, and `overflow(hidden)` for the counter of the hidden ones. */
export interface AvatarGroupLabels extends AvatarLabels {
  overflow: (hidden: number) => string
}

export interface AvatarGroupOwnProps {
  /**
   * Color scheme of the fallback, from the theme palette, including custom schemes added to it.
   *
   * @default 'secondary'
   */
  colorScheme?: ColorScheme
  /** Most avatars shown. The rest collapse into an overflow counter. */
  max?: number
  /**
   * Corners of the Avatar: `pill` is a circle and `rounded` a rounded square.
   *
   * @default 'pill'
   */
  shape?: Shape
  /**
   * Size of the Avatar.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * Visual variant of the fallback. `subtle` tints it, `solid` fills it and `outline` draws its
   * border. `unstyled` drops the Loica styles so you can bring your own.
   *
   * @default 'subtle'
   */
  variant?: AvatarVariant
}

type AvatarGroupRootAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'hidden' | 'id' | 'title'
>

export type AvatarGroupProps = Omit<ComponentProps, 'index'> &
  AvatarGroupRootAttributes &
  AvatarGroupOwnProps &
  RefAttributes<HTMLDivElement>

const groupRole = 'group'

/** A `role="group"` that stacks the avatars. Name it with `aria-label` (`Team members`). */
export function AvatarGroup({
  children,
  className,
  colorScheme,
  max,
  ref,
  shape,
  size,
  variant,
  ...rest
}: AvatarGroupProps): ReactNode {
  const avatars = Children.toArray(children)
  const limit = max !== undefined && max < avatars.length ? Math.max(max, 0) : avatars.length
  const hidden = avatars.length - limit
  const context = useMemo(
    () => ({ colorScheme, shape, size, variant }),
    [colorScheme, shape, size, variant],
  )

  return (
    <>
      <Styles of={styles} />
      <AvatarGroupContext.Provider value={context}>
        <div
          className={joinClasses(variant !== 'unstyled' && styles.group, className)}
          data-loica-avatar-group=""
          ref={ref}
          role={groupRole}
          {...rest}
        >
          {avatars.slice(0, limit)}
          {hidden > 0 ? <AvatarOverflow count={hidden} /> : null}
        </div>
      </AvatarGroupContext.Provider>
    </>
  )
}
