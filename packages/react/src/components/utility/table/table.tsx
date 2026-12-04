'use client'

import type { CSSProperties, ForwardedRef, HTMLAttributes } from 'react'
import { forwardRef, useEffect, useMemo, useState } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { hasPart } from '../../../overlay/has-part'
import type { ComponentProps, Size } from '../../../theme'
import styles from './table.module.css'
import { TableContext } from './table-context'
import { TableElement } from './table-element'
import { TableLoading } from './table-loading'

export type TableVariant = 'plain' | 'bordered' | 'striped' | 'unstyled'

export interface TableOwnProps {
  /**
   * Highlights the row under the pointer.
   * @default false
   */
  hoverable?: boolean
  /**
   * Marks the table as busy while the data is on its way: it sets `aria-busy` and `data-loading`
   * on the `<table>`, covers the body with a translucent veil (`TableLoading`) and shows a
   * `Loader` in the middle.
   * @default false
   */
  loading?: boolean
  /**
   * Maximum height of the box around the table. The body scrolls inside it. A number is in
   * pixels.
   */
  maxHeight?: number | string
  /**
   * Density of the Table: the padding of its cells.
   * @default 'md'
   */
  size?: Size
  /**
   * Keeps the header cells at the top of the box while the body scrolls. It needs `maxHeight`,
   * or a height on the container, to have something to scroll.
   * @default false
   */
  stickyHeader?: boolean
  /**
   * Visual variant. `plain` draws a line under every row, `bordered` borders every cell and
   * `striped` alternates the background of the rows. `unstyled` drops the Loica styles so you
   * can bring your own; the scrolling box and the sticky header keep working.
   * @default 'plain'
   */
  variant?: TableVariant
}

type TableRootAttributes = Pick<
  HTMLAttributes<HTMLTableElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'hidden' | 'id' | 'title'
>

export type TableProps = Omit<ComponentProps, 'index'> & TableRootAttributes & TableOwnProps

const TABLE_PARTS = [TableElement, TableLoading]

interface Overflow {
  overflowing: boolean
  visibleWidth: number
}

function useOverflow(container: HTMLElement | null): Overflow {
  const [overflow, setOverflow] = useState<Overflow>({ overflowing: false, visibleWidth: 0 })

  useEffect(() => {
    if (!container) return undefined
    const measure = (): void => {
      const overflowing =
        container.scrollWidth > container.clientWidth ||
        container.scrollHeight > container.clientHeight
      const visibleWidth = overflowing ? container.clientWidth : 0
      setOverflow((current) =>
        current.overflowing === overflowing && current.visibleWidth === visibleWidth
          ? current
          : { overflowing, visibleWidth },
      )
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    if (container.firstElementChild) observer.observe(container.firstElementChild)
    return () => observer.disconnect()
  }, [container])

  return overflow
}

export const Table = forwardRef<HTMLTableElement, TableProps>(
  (
    {
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      children,
      className,
      hoverable = false,
      loading = false,
      maxHeight,
      size = 'md',
      stickyHeader = false,
      style,
      variant = 'plain',
      ...rest
    }: TableProps,
    ref: ForwardedRef<HTMLTableElement>,
  ) => {
    const isStyled = variant !== 'unstyled'
    const [container, setContainer] = useState<HTMLElement | null>(null)
    const { overflowing: scrollable, visibleWidth } = useOverflow(container)
    const containerStyle: CSSProperties | undefined =
      maxHeight === undefined && !scrollable
        ? style
        : {
            maxHeight,
            ...(scrollable && { '--table-visible-width': `${visibleWidth}px` }),
            ...style,
          }
    const context = useMemo(
      () => ({
        ariaLabel,
        ariaLabelledBy,
        hoverable,
        isStyled,
        loading,
        size,
        stickyHeader,
        tableRef: ref,
        variant,
      }),
      [
        ariaLabel,
        ariaLabelledBy,
        hoverable,
        isStyled,
        loading,
        ref,
        size,
        stickyHeader,
        variant,
      ],
    )

    return (
      <TableContext.Provider value={context}>
        <section
          aria-label={scrollable ? ariaLabel : undefined}
          aria-labelledby={scrollable ? ariaLabelledBy : undefined}
          className={joinClasses(isStyled && styles.container, className)}
          data-loica-table=""
          data-scrollable={scrollable ? '' : undefined}
          ref={setContainer}
          style={containerStyle}
          {...(scrollable && { tabIndex: 0 })}
        >
          {hasPart(children, TABLE_PARTS) ? (
            children
          ) : (
            <>
              <TableLoading />
              <TableElement {...rest}>{children}</TableElement>
            </>
          )}
        </section>
      </TableContext.Provider>
    )
  },
)

Table.displayName = 'Table'
