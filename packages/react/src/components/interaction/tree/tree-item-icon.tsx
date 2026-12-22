'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useTreeContext } from './tree-context'
import styles from './tree.module.css'
import { Styles } from '../../../overlay/styles'

type TreeItemIconRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type TreeItemIconProps = Omit<ComponentProps, 'index'> &
  TreeItemIconRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The leading icon of the node. It renders nothing without children. */
export function TreeItemIcon({ children, className, ref, style }: TreeItemIconProps): ReactNode {
  const { isStyled } = useTreeContext('TreeItemIcon')
  if (!children)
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
        data-loica-tree-item-icon=""
        ref={ref}
        style={style}
      >
        {children}
      </span>
    </>
  )
}
