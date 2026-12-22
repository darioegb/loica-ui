'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { ChevronRightIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useTreeContext, useTreeItemContext } from './tree-context'
import styles from './tree.module.css'
import { Styles } from '../../../overlay/styles'

type TreeItemChevronRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type TreeItemChevronProps = Omit<ComponentProps, 'index'> &
  TreeItemChevronRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The arrow of a branch. It is empty on a leaf, and `children` replaces the arrow. It has
 * `data-visible` on a branch.
 */
export function TreeItemChevron({
  children,
  className,
  ref,
  style,
}: TreeItemChevronProps): ReactNode {
  const { isStyled } = useTreeContext('TreeItemChevron')
  const { hasChildren } = useTreeItemContext('TreeItemChevron')

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.chevron, className)}
        data-loica-tree-item-chevron=""
        data-visible={hasChildren ? '' : undefined}
        ref={ref}
        style={style}
      >
        {hasChildren ? (children ?? <ChevronRightIcon />) : null}
      </span>
    </>
  )
}
