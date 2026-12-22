'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { useModalContext } from './modal-context'
import styles from './modal.module.css'
import { Styles } from '../../../overlay/styles'

type ModalFooterRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type ModalFooterProps = Omit<ComponentProps, 'index'> &
  ModalFooterRootAttributes &
  RefAttributes<HTMLDivElement>

/** A row for the actions. */
export function ModalFooter({ children, className = '', ref, style }: ModalFooterProps): ReactNode {
  const { isStyled } = useModalContext('ModalFooter')
  const classes = [isStyled && styles.footer, className].filter(Boolean).join(' ')

  return (
    <>
      <Styles of={styles} />
      <div className={classes} ref={ref} style={style}>
        {children}
      </div>
    </>
  )
}
