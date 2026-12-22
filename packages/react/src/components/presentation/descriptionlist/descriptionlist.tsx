import type { ComponentPropsWithRef, ReactNode } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { Size } from '../../../theme'
import styles from './descriptionlist.module.css'
import { Styles } from '../../../overlay/styles'

export type DescriptionListLayout = 'inline' | 'stacked'

export type DescriptionListVariant = 'default' | 'unstyled'

export interface DescriptionListOwnProps {
  /**
   * Where the details go. `stacked` puts each one under its term, and `inline` puts the terms in
   * a column on the left, as wide as the longest one, and the details beside them.
   *
   * @since 1.2
   * @default 'stacked'
   */
  layout?: DescriptionListLayout
  /**
   * Size of the text and of the space between the terms.
   *
   * @since 1.2
   * @default 'md'
   */
  size?: Size
  /**
   * `unstyled` drops the Loica styles, so you can lay the terms out yourself. The `data-*`
   * attributes stay.
   *
   * @since 1.2
   * @default 'default'
   */
  variant?: DescriptionListVariant
}

export type DescriptionListProps = ComponentPropsWithRef<'dl'> & DescriptionListOwnProps

/**
 * A list of terms and their details, on the native `dl`: the fields of a record, the facts of a
 * project. Write a `DescriptionTerm` followed by its `DescriptionDetails`, as direct children.
 *
 * @since 1.2
 */
export function DescriptionList({
  className,
  layout = 'stacked',
  ref,
  size = 'md',
  variant = 'default',
  ...rest
}: DescriptionListProps): ReactNode {
  const isStyled = variant !== 'unstyled'
  return (
    <>
      <Styles of={styles} />
      <dl
        className={joinClasses(isStyled && styles.descriptionlist, className)}
        data-layout={layout}
        data-loica-descriptionlist=""
        data-size={size}
        ref={ref}
        {...rest}
      />
    </>
  )
}
