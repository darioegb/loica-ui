'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { hasPart } from '../../../overlay/has-part'
import type { ComponentProps } from '../../../theme'
import { useTreeContext, useTreeItemContext } from './tree-context'
import { TreeItemCheckbox } from './tree-item-checkbox'
import { TreeItemChevron } from './tree-item-chevron'
import { TreeItemIcon } from './tree-item-icon'
import styles from './tree.module.css'
import { Styles } from '../../../overlay/styles'

export interface TreeItemLabelOwnProps {
  /** Icon shown before the text. It has no effect when the label is composed with parts. */
  icon?: ReactNode
}

type TreeItemLabelRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'title'>

export type TreeItemLabelProps = Omit<ComponentProps, 'index'> &
  TreeItemLabelRootAttributes &
  TreeItemLabelOwnProps &
  RefAttributes<HTMLSpanElement>

const LABEL_PARTS = [TreeItemChevron, TreeItemCheckbox, TreeItemIcon]

/**
 * The text of the node, with the chevron of a branch, the checkbox of a `checkbox` tree and an
 * optional leading icon. Given `TreeItemChevron`, `TreeItemCheckbox` or `TreeItemIcon` as children
 * it renders them as written, and `icon` has no effect.
 */
export function TreeItemLabel({
  children,
  className,
  icon,
  ref,
  style,
  ...rest
}: TreeItemLabelProps): ReactNode {
  const { isStyled } = useTreeContext('TreeItemLabel')
  const item = useTreeItemContext('TreeItemLabel')

  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.label, className)}
        data-loica-tree-item-label=""
        id={item.labelId}
        ref={ref}
        style={style}
        {...rest}
      >
        {hasPart(children, LABEL_PARTS) ? (
          children
        ) : (
          <>
            <TreeItemChevron />
            <TreeItemCheckbox />
            {icon ? <TreeItemIcon>{icon}</TreeItemIcon> : null}
            {children}
          </>
        )}
      </span>
    </>
  )
}
