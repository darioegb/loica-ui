import type { CSSProperties, HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ColorScheme, ComponentProps, Size } from '../../../theme'
import { schemeVar } from '../../../theme'
import styles from './icon.module.css'
import { Styles } from '../../../overlay/styles'

export type IconVariant = 'default' | 'unstyled'

export interface IconOwnProps {
  /** Color scheme from the theme palette. Without it the Icon takes the current text color. */
  colorScheme?: ColorScheme
  /**
   * Accessible name, rendered as text that only screen readers get. Without it the Icon is hidden
   * from assistive technology.
   */
  label?: string
  /**
   * Size of the Icon.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * Visual variant. `unstyled` drops the Loica classes, so the size and the color are up to you:
   * it is one em wide and tall unless `--icon-size` or your classes say otherwise.
   *
   * @default 'default'
   */
  variant?: IconVariant
}

type IconRootAttributes = Pick<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'hidden' | 'id' | 'title'
>

export type IconProps = Omit<ComponentProps, 'index'> &
  IconRootAttributes &
  IconOwnProps &
  RefAttributes<HTMLSpanElement>

const iconColorVars = (colorScheme?: ColorScheme, style?: CSSProperties): CSSProperties => ({
  ...(colorScheme ? { '--icon-color': schemeVar(colorScheme, 'text') } : {}),
  ...style,
})

export function Icon({
  children,
  className,
  colorScheme,
  label,
  ref,
  size = 'md',
  style,
  variant = 'default',
  ...rest
}: IconProps): ReactNode {
  const isStyled = variant !== 'unstyled'

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden={label ? undefined : true}
        className={joinClasses(isStyled && styles.icon, isStyled && styles[size], className)}
        data-loica-icon=""
        ref={ref}
        style={iconColorVars(colorScheme, style)}
        {...rest}
      >
        <span aria-hidden="true" data-loica-icon-glyph="">
          {children}
        </span>
        {label ? <span data-loica-icon-label="">{label}</span> : null}
      </span>
    </>
  )
}
