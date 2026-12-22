'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useAlertContext } from './alert-context'
import styles from './alert.module.css'
import { Styles } from '../../../overlay/styles'

type AlertIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type AlertIconProps = Omit<ComponentProps, 'index'> &
  AlertIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The icon, `aria-hidden`. Without children it shows the icon of the status, or the `icon` of the
 * `Alert`; it renders nothing when `icon` is `false`.
 */
export function AlertIcon({ children, className, ref, style }: AlertIconProps): ReactNode {
  const { icon, isStyled } = useAlertContext('AlertIcon')
  const content = children ?? icon
  if (!content)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.icon, className)}
        data-loica-alert-icon=""
        ref={ref}
        style={style}
      >
        {content}
      </span>
    </>
  )
}
