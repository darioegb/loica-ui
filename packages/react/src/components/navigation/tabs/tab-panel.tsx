'use client'

import type { HTMLAttributes, LazyExoticComponent, ReactNode, RefAttributes } from 'react'
import { createElement, Suspense } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { Loader } from '../../presentation/loader'
import { lazyLoadContent } from '../../../utils/lazy'
import type { ComponentProps } from '../../../theme'
import styles from './tabs.module.css'
import { getPanelId, getTabId, useTabIndex, useTabsContext } from './tabs-context'
import { Styles } from '../../../overlay/styles'

export interface TabPanelOwnProps {
  /**
   * The position of the panel, for a panel that is not a direct child of `TabPanels` (a wrapped one)
   * and so can't be counted. Without it the panels take their order.
   */
  index?: number
}

type TabPanelRootAttributes = Pick<HTMLAttributes<HTMLDivElement>, 'children' | 'hidden' | 'title'>

export type TabPanelProps = Omit<ComponentProps, 'index'> &
  TabPanelRootAttributes &
  TabPanelOwnProps &
  RefAttributes<HTMLDivElement>

/** The content of a tab, shown while its `Tab` is selected. */
export function TabPanel({
  children,
  className,
  index: indexProp,
  ref,
  ...rest
}: TabPanelProps): ReactNode {
  const { baseId, colorScheme, isStyled, lazy } = useTabsContext('TabPanel')
  const index = useTabIndex('TabPanel', indexProp)

  const tabContent = lazy ? lazyLoadContent(children) : children

  return (
    <>
      <Styles of={styles} />
      <div
        aria-labelledby={getTabId(baseId, index)}
        className={joinClasses(isStyled && styles.panel, className)}
        data-loica-tabs-panel=""
        id={getPanelId(baseId, index)}
        ref={ref}
        role="tabpanel"
        tabIndex={0}
        {...rest}
      >
        {lazy ? (
          <Suspense fallback={<Loader colorScheme={colorScheme} />}>
            {createElement(tabContent as LazyExoticComponent<() => ReactNode>)}
          </Suspense>
        ) : (
          (tabContent as ReactNode)
        )}
      </div>
    </>
  )
}
