'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { CheckIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { useSelectOptionContext } from './select-option-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectOptionCheckRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectOptionCheckProps = Omit<ComponentProps, 'index'> &
  SelectOptionCheckRootAttributes &
  RefAttributes<HTMLSpanElement>

/**
 * The check at the end of an option, shown while it is chosen. Its `children` replace the check.
 */
export function SelectOptionCheck({
  children,
  className,
  ref,
  style,
}: SelectOptionCheckProps): ReactNode {
  const { isStyled } = useSelectContext('SelectOptionCheck')
  const { selected } = useSelectOptionContext('SelectOptionCheck')
  if (!selected)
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
        className={joinClasses(isStyled && styles.check, className)}
        data-loica-select-option-check=""
        ref={ref}
        style={style}
      >
        {children ?? <CheckIcon />}
      </span>
    </>
  )
}
