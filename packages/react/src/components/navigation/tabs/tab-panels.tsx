'use client'

import { Children } from 'react'
import type { HTMLAttributes, ReactNode, RefAttributes } from 'react'
import type { ComponentProps } from '../../../theme'
import { TabIndexContext, useTabsContext } from './tabs-context'

export type TabPanelsProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'hidden' | 'id' | 'title'> &
  RefAttributes<HTMLDivElement>

/** The box that holds the `TabPanel` items, one per `Tab` and in the same order. */
export function TabPanels({ children, ref, ...rest }: TabPanelsProps): ReactNode {
  const { index } = useTabsContext('TabPanels')

  return (
    <div data-loica-tabs-panels="" ref={ref} {...rest}>
      {Children.map(Children.toArray(children), (child, i) =>
        i === index ? <TabIndexContext.Provider value={i}>{child}</TabIndexContext.Provider> : null,
      )}
    </div>
  )
}
