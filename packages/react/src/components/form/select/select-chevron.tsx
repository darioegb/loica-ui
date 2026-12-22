'use client'

import type { ButtonHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { ChevronDownIcon } from '../../../overlay/icons'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { useSelectTriggerContext } from './select-trigger-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectChevronRootAttributes = Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

export type SelectChevronProps = Omit<ComponentProps, 'index'> &
  SelectChevronRootAttributes &
  RefAttributes<HTMLButtonElement>

/** The button with the arrow that opens the list. Its `children` replace the arrow. */
export function SelectChevron({ children, className, ref, style }: SelectChevronProps): ReactNode {
  const context = useSelectContext('SelectChevron')
  const { toggle } = useSelectTriggerContext('SelectChevron')

  return (
    <>
      <Styles of={styles} />
      <button
        aria-hidden="true"
        className={joinClasses(context.isStyled && styles.chevron, className)}
        data-disabled={context.disabled ? '' : undefined}
        data-loica-select-chevron=""
        disabled={context.disabled}
        onClick={toggle}
        onMouseDown={(event) => event.preventDefault()}
        ref={ref}
        style={style}
        tabIndex={-1}
        type="button"
      >
        {children ?? <ChevronDownIcon />}
      </button>
    </>
  )
}
