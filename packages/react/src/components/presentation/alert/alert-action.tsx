'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useAlertContext } from './alert-context'
import styles from './alert.module.css'
import { Styles } from '../../../overlay/styles'

type AlertActionRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children'>

export type AlertActionProps = Omit<ComponentProps, 'index'> &
  AlertActionRootAttributes &
  RefAttributes<HTMLDivElement>

/** Where an action, such as a button or a link, goes. */
export function AlertAction({ children, className, ref, style }: AlertActionProps): ReactNode {
  const { isStyled } = useAlertContext('AlertAction')

  return (
    <>
      <Styles of={styles} />
      <div
        className={joinClasses(isStyled && styles.action, className)}
        data-loica-alert-action=""
        ref={ref}
        style={style}
      >
        {children}
      </div>
    </>
  )
}
