import type { ComponentPropsWithRef, ReactNode } from 'react'
import { Children } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ColorScheme, Shape, Size } from '../../../theme'
import { tagColorVars } from '../shared/tag-vars'
import tag from '../shared/tag.module.css'
import styles from './badge.module.css'
import { Styles } from '../../../overlay/styles'

export interface BadgeOwnProps {
  /**
   * Color scheme from the theme palette, including custom schemes added to it.
   *
   * @default 'primary'
   */
  colorScheme?: ColorScheme
  /**
   * Shows a dot before the content, in the color of the text. With no children it is a dot on its
   * own. The dot is `aria-hidden` and carries `data-loica-badge-dot`.
   *
   * @default false
   */
  dot?: boolean
  /**
   * The content of the Badge, as a prop, so it can be written without children:
   * `<Badge label="New" />`. `children` take its place when both are set.
   */
  label?: ReactNode
  /**
   * Corners of the Badge.
   *
   * @default 'rounded'
   */
  shape?: Shape
  /**
   * Size of the Badge.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * Visual variant. `solid` fills the Badge, `subtle` tints it and `outline` only draws its
   * border. `unstyled` drops the Loica styles so you can bring your own.
   *
   * @default 'solid'
   */
  variant?: BadgeVariant
}

export type BadgeVariant = 'solid' | 'outline' | 'subtle' | 'unstyled'

export type BadgeProps = ComponentPropsWithRef<'span'> & BadgeOwnProps

export function Badge({
  children,
  className = '',
  colorScheme = 'primary',
  dot = false,
  label,
  ref,
  role,
  shape = 'rounded',
  size = 'md',
  style,
  variant = 'solid',
  ...rest
}: BadgeProps): ReactNode {
  const isStyled = variant !== 'unstyled'
  const content = children ?? label
  const isDotOnly = dot && Children.count(content) === 0
  const isNamed = Boolean(rest['aria-label'] ?? rest['aria-labelledby'])
  const resolvedRole = role ?? (isNamed ? 'img' : undefined)
  const classes = joinClasses(
    isStyled && styles.badge,
    isStyled && tag[size],
    isStyled && tag[shape],
    isStyled && tag[variant],
    isStyled && isDotOnly && styles.dotOnly,
    className,
  )

  return (
    <>
      <Styles of={tag} />
      <Styles of={styles} />
      <span
        className={classes}
        data-loica-badge=""
        ref={ref}
        role={resolvedRole}
        style={tagColorVars('badge', colorScheme, style)}
        {...rest}
      >
        {dot ? (
          <span
            aria-hidden="true"
            className={isStyled ? styles.dot : undefined}
            data-loica-badge-dot=""
          />
        ) : null}
        {content}
      </span>
    </>
  )
}
