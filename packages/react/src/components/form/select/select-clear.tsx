'use client'

import type { ReactNode, RefAttributes } from 'react'
import { OverlayClose, type OverlayCloseProps } from '../../../overlay/overlay-close'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

export type SelectClearProps = OverlayCloseProps & RefAttributes<HTMLElement>

/**
 * The button that clears the value. It renders nothing when the select is not `clearable` or has no
 * value. Its name is the `clear` label of the `Select` unless you give it a `label`, and an element
 * given as `children`, such as a `Button`, becomes the button.
 */
export function SelectClear({ label, ref, ...props }: SelectClearProps): ReactNode {
  const context = useSelectContext('SelectClear')
  if (!context.canClear || context.selected.length === 0)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />
      <OverlayClose
        {...props}
        closeClassName={context.isStyled ? styles.clear : undefined}
        data-loica-select-clear=""
        label={label ?? context.labels.clear}
        onClose={context.clear}
        ref={ref}
      />
    </>
  )
}
