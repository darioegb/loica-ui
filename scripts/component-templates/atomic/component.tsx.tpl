import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react'
import type { ColorScheme, Size } from '../../../theme'
import { schemeVar } from '../../../theme'
import styles from './__slug__.module.css'

export interface __Name__OwnProps {
  colorScheme?: ColorScheme
  size?: Size
  variant?: __Name__Variant
}

export type __Name__Variant = 'solid' | 'unstyled'

export type __Name__Props = ComponentPropsWithRef<'div'> & __Name__OwnProps

const __camel__ColorVars = (colorScheme: ColorScheme, style?: CSSProperties): CSSProperties =>
  ({
    '--__slug__-solid': schemeVar(colorScheme, 'solid'),
    '--__slug__-contrast': schemeVar(colorScheme, 'solid-contrast'),
    ...style,
  }) as CSSProperties

export function __Name__({
  children,
  className = '',
  colorScheme = 'primary',
  ref,
  size = 'md',
  style,
  variant = 'solid',
  ...rest
}: __Name__Props): ReactNode {
  const isStyled = variant !== 'unstyled'
  const classes = [
    isStyled && styles.__slug__,
    isStyled && styles[size],
    isStyled && styles[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} ref={ref} style={__camel__ColorVars(colorScheme, style)} {...rest}>
      {children}
    </div>
  )
}
