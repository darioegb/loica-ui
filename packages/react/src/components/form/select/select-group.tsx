'use client'

import type { ReactNode, RefAttributes } from 'react'
import { useId, useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { SelectGroupContext } from './select-group-context'
import { SelectGroupLabel } from './select-group-label'
import { hasPart } from '../../../overlay/has-part'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

export interface SelectGroupOwnProps {
  /** The options of the group, and optionally a `SelectGroupLabel`. */
  children?: ReactNode
  /** The title of the group. */
  label?: ReactNode
}

export type SelectGroupProps = Omit<ComponentProps, 'index'> &
  SelectGroupOwnProps &
  RefAttributes<HTMLDivElement>

/**
 * A titled set of options. Given a `SelectGroupLabel` it renders it where you put it. It hides
 * itself when the search leaves it empty.
 */
export function SelectGroup({
  children,
  className,
  label,
  ref,
  style,
}: SelectGroupProps): ReactNode {
  const { isStyled } = useSelectContext('SelectGroup')
  const labelId = useId()
  const groupContext = useMemo(() => ({ labelId }), [labelId])

  return (
    <>
      <Styles of={styles} />
      <SelectGroupContext.Provider value={groupContext}>
        <div
          aria-labelledby={labelId}
          className={joinClasses(isStyled && styles.group, className)}
          data-loica-select-group=""
          ref={ref}
          role="group"
          style={style}
        >
          {hasPart(children, [SelectGroupLabel]) ? (
            children
          ) : (
            <>
              <SelectGroupLabel>{label}</SelectGroupLabel>
              {children}
            </>
          )}
        </div>
      </SelectGroupContext.Provider>
    </>
  )
}
