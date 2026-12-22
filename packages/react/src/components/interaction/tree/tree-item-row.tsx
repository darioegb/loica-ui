'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useTreeContext, useTreeItemContext } from './tree-context'
import styles from './tree.module.css'
import { Styles } from '../../../overlay/styles'

type TreeItemRowRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'title'>

export type TreeItemRowProps = Omit<ComponentProps, 'index'> &
  TreeItemRowRootAttributes &
  RefAttributes<HTMLDivElement>

const hasSelectedState = (selection: string): boolean =>
  selection === 'single' || selection === 'multiple'

/**
 * The focusable row of a node, with `role="treeitem"` and its `aria-*` state, around the
 * `TreeItemLabel`. The `TreeItem` renders it around its children; write it yourself to give it a
 * class. It has `data-selected`, `data-expanded`, `data-disabled` and `data-checked`.
 */
export function TreeItemRow({
  children,
  className,
  ref,
  style,
  ...rest
}: TreeItemRowProps): ReactNode {
  const tree = useTreeContext('TreeItemRow')
  const item = useTreeItemContext('TreeItemRow')
  const { checked, disabled, expanded, hasChildren, selected, value } = item

  return (
    <>
      <Styles of={styles} />
      <div
        {...rest}
        aria-checked={checked}
        aria-disabled={disabled || undefined}
        aria-expanded={hasChildren ? expanded : undefined}
        aria-label={item.ariaLabel}
        aria-labelledby={item.ariaLabel ? undefined : item.labelId}
        aria-level={item.level}
        aria-owns={hasChildren ? item.groupId : undefined}
        aria-selected={hasSelectedState(tree.selection) ? selected : undefined}
        className={joinClasses(tree.isStyled && styles.row, className)}
        data-checked={checked === undefined ? undefined : String(checked)}
        data-disabled={disabled ? '' : undefined}
        data-expanded={expanded ? '' : undefined}
        data-loica-tree-item-row=""
        data-loica-tree-value={value}
        data-selected={selected ? '' : undefined}
        onClick={(event) => {
          if (disabled) return
          const onChevron = (event.target as HTMLElement).closest('[data-loica-tree-item-chevron]')
          if (onChevron && hasChildren && tree.selection === 'checkbox') tree.toggleExpanded(value)
          else if (event.shiftKey && tree.selection === 'multiple') {
            event.currentTarget.focus()
            tree.selectRange(value)
          } else tree.activate(value, hasChildren)
        }}
        onFocus={(event) => {
          if (event.target === event.currentTarget) tree.setActive(value)
        }}
        onMouseDown={(event) => {
          // Shift+click would otherwise also select the text between the two rows.
          if (event.shiftKey && tree.selection === 'multiple') event.preventDefault()
        }}
        onKeyDown={(event) => {
          if (!disabled) tree.onItemKeyDown(event, value, hasChildren)
        }}
        ref={ref}
        role="treeitem"
        style={style}
        tabIndex={!disabled && tree.activeValue === value ? 0 : -1}
      >
        {children}
      </div>
    </>
  )
}
