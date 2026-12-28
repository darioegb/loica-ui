'use client'

import type { ComponentPropsWithRef, ReactNode } from 'react'
import { get__Name__ContentId, use__Name__Context } from './__slug__-context'
import styles from './__slug__.module.css'

export type __Name__ContentProps = ComponentPropsWithRef<'div'>

export function __Name__Content({
  children,
  className = '',
  id,
  ref,
  ...rest
}: __Name__ContentProps): ReactNode {
  const { baseId, isStyled, size } = use__Name__Context()
  const classes = [isStyled && styles.content, isStyled && styles[size], className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} id={id ?? get__Name__ContentId(baseId)} ref={ref} {...rest}>
      {children}
    </div>
  )
}
