'use client'

import type { ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { Divider } from '../../presentation/divider'
import { useDropdownContext } from './dropdown-context'
import styles from './dropdown.module.css'
import { Styles } from '../../../overlay/styles'

export type DropdownSeparatorProps = Omit<ComponentProps, 'index'> & RefAttributes<HTMLHRElement>

/** A line between groups of items. */
export function DropdownSeparator({ className, ref, style }: DropdownSeparatorProps): ReactNode {
  const { isStyled } = useDropdownContext('DropdownSeparator')
  return (
    <>
      <Styles of={styles} />
      <Divider
        className={joinClasses(isStyled && styles.separator, className)}
        data-loica-dropdown-separator=""
        ref={ref}
        spacing={isStyled ? 'sm' : undefined}
        style={style}
        variant={isStyled ? 'solid' : 'unstyled'}
      />
    </>
  )
}
