'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { CheckIcon, MinusIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import type { TreeCheckState } from './tree-checks'
import { useTreeContext, useTreeItemContext } from './tree-context'
import styles from './tree.module.css'
import { Styles } from '../../../overlay/styles'

type TreeItemCheckboxRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type TreeItemCheckboxProps = Omit<ComponentProps, 'index'> &
  TreeItemCheckboxRootAttributes &
  RefAttributes<HTMLSpanElement>

const checkboxIcon = (checked: TreeCheckState | undefined): ReactNode => {
  if (checked === 'mixed') return <MinusIcon />
  return checked ? <CheckIcon /> : null
}

const checkboxState = (checked: TreeCheckState | undefined): string => {
  if (checked === 'mixed') return 'mixed'
  return checked ? 'checked' : 'unchecked'
}

/**
 * The checkbox of a `checkbox` tree, which renders nothing in the other trees. `children` replaces
 * the check mark. It has `data-state` (`checked`, `unchecked` or `mixed`).
 */
export function TreeItemCheckbox({
  children,
  className,
  ref,
  style,
}: TreeItemCheckboxProps): ReactNode {
  const { isStyled, selection } = useTreeContext('TreeItemCheckbox')
  const { checked } = useTreeItemContext('TreeItemCheckbox')
  if (selection !== 'checkbox')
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
        className={joinClasses(isStyled && styles.checkbox, className)}
        data-loica-tree-item-checkbox=""
        data-state={checkboxState(checked)}
        ref={ref}
        style={style}
      >
        {children ?? checkboxIcon(checked)}
      </span>
    </>
  )
}
