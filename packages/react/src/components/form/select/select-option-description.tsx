'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useEffect } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { useSelectContext } from './select-context'
import { useSelectOptionContext } from './select-option-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectOptionDescriptionRootAttributes = Pick<HTMLAttributes<HTMLSpanElement>, 'children'>

export type SelectOptionDescriptionProps = Omit<ComponentProps, 'index'> &
  SelectOptionDescriptionRootAttributes &
  RefAttributes<HTMLSpanElement>

/** The description of an option. Its `children` replace the `description` of the option. */
export function SelectOptionDescription({
  children,
  className,
  ref,
  style,
}: SelectOptionDescriptionProps): ReactNode {
  const { isStyled } = useSelectContext('SelectOptionDescription')
  const option = useSelectOptionContext('SelectOptionDescription')
  const { setDescribed } = option
  const content = children ?? option.description

  useEffect(() => {
    if (!content) return undefined
    setDescribed(true)
    return () => setDescribed(false)
  }, [content, setDescribed])

  if (!content)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  return (
    <>
      <Styles of={styles} />{' '}
      <span
        className={joinClasses(isStyled && styles.description, className)}
        data-loica-select-option-description=""
        id={option.descriptionId}
        ref={ref}
        style={style}
      >
        {content}
      </span>
    </>
  )
}
