'use client'

import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import { Children } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { TabIndexContext, useTabsContext } from './tabs-context'
import styles from './tabs.module.css'
import { Styles } from '../../../overlay/styles'

export type TabListProps = Omit<ComponentProps, 'index'> &
  Pick<
    HTMLAttributes<HTMLDivElement>,
    'aria-label' | 'aria-labelledby' | 'children' | 'hidden' | 'id' | 'title'
  > &
  RefAttributes<HTMLDivElement>

/** The `tablist` that holds the `Tab` items. It has `data-orientation` and `data-alignment`. */
export function TabList({ children, className, ref, ...rest }: TabListProps): ReactNode {
  const { alignment, isStyled, orientation, variant } = useTabsContext('TabList')

  return (
    <>
      <Styles of={styles} />
      <div
        aria-orientation={orientation}
        className={joinClasses(isStyled && styles[variant], className)}
        data-alignment={alignment}
        data-orientation={orientation}
        data-loica-tabs-list=""
        ref={ref}
        role="tablist"
        {...rest}
      >
        {Children.map(Children.toArray(children), (child, i) => (
          <TabIndexContext.Provider value={i}>{child}</TabIndexContext.Provider>
        ))}
      </div>
    </>
  )
}
