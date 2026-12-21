'use client'

import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react'
import { useId, useMemo } from 'react'
import type { ColorScheme, Size } from '../../../theme'
import { schemeVar } from '../../../theme'
import { __Name__Context } from './__slug__-context'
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
  id,
  ref,
  size = 'md',
  style,
  variant = 'solid',
  ...rest
}: __Name__Props): ReactNode {
  const generatedId = useId()
  const baseId = id ?? generatedId
  const isStyled = variant !== 'unstyled'
  const classes = [isStyled && styles.__slug__, isStyled && styles[variant], className]
    .filter(Boolean)
    .join(' ')
  const context = useMemo(() => ({ baseId, isStyled, size }), [baseId, isStyled, size])

  return (
    <__Name__Context.Provider value={context}>
      <div
        className={classes}
        id={baseId}
        ref={ref}
        style={__camel__ColorVars(colorScheme, style)}
        {...rest}
      >
        {children}
      </div>
    </__Name__Context.Provider>
  )
}
