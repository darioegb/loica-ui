'use client'

import type { ForwardedRef, HTMLAttributes, ReactNode } from 'react'
import { forwardRef, useCallback, useMemo, useState } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { useLabels, useResolvedLocale } from '../../../locale/locale-provider'
import { mergeRefs } from '../../../overlay/trigger'
import { useControllableState } from '../../../overlay/use-controllable-state'
import type { ColorScheme, ComponentProps, Shape, Size } from '../../../theme'
import { PaginatorContext, type PaginatorLabels, type PaginatorVariant } from './paginator-context'
import { PaginatorList } from './paginator-list'
import styles from './paginator.module.css'
import { getPaginatorItems, type PaginatorEntry } from './paginator-range'
import { usePaginatorFit } from './use-paginator-fit'

export interface PaginatorChange {
  /** The page, starting at 1. */
  page: number
  /** The number of items in a page. */
  pageSize: number
}

export interface PaginatorOwnProps {
  /**
   * Color scheme from the theme palette, including custom schemes added to it. It colors the
   * current page; the other buttons are neutral.
   *
   * @default 'primary'
   */
  colorScheme?: ColorScheme
  /**
   * The page that is current first, when the Paginator is not controlled.
   *
   * @default 1
   */
  defaultPage?: number
  /**
   * The page size that is chosen first, when the Paginator is not controlled. A
   * `PaginatorPageSize` changes it.
   *
   * @default 10
   */
  defaultPageSize?: number
  /**
   * Disables every button.
   *
   * @default false
   */
  disabled?: boolean
  /**
   * Makes the page buttons links: it gets a page number and returns its URL, and `PaginatorPage`,
   * `PaginatorPrevious`, `PaginatorNext`, `PaginatorFirst` and `PaginatorLast` render a `Button` with that
   * `href`, which is an `<a>`, or the link of the `LinkProvider`. A part that is disabled, or the one that
   * goes where there is no page (`Previous` on the first page), has no `href`. The current page keeps its link,
   * with `aria-current="page"`. A plain click still calls `onPageChange` and does not prevent the default, so
   * a link without a router navigates, while a click with Ctrl, Cmd, Shift or Alt, which opens the page somewhere
   * else, does not change this page. The page size is not a link: it goes through `onPageSizeChange`.
   * A `Paginator` that follows the URL needs no `onPageChange`.
   *
   * @since 1.6
   */
  getHref?: (page: number) => string
  /**
   * BCP 47 tag (`es`, `es-AR`, `en-US`) that sets how the numbers of the summary are written, such as the thousands separator of `1.234`. Falls back to the `locale` of the `LocaleProvider`, then to `en`.
   */
  locale?: string
  /**
   * Called once for each change the user makes, with the page and the page size together. A click on a page
   * gives that page and the current size; a new size in a `PaginatorPageSize` gives the size and the page that
   * keeps the first item of the old page in view, in one call, where `onPageSizeChange` and `onPageChange` are two.
   * It is called after those two, which still work as before.
   *
   * @since 1.6
   */
  onChange?: (change: PaginatorChange) => void
  /** Called with the new page when the user picks another one. */
  onPageChange?: (page: number) => void
  /**
   * Called with the new page size when the user picks another one in a `PaginatorPageSize`. The
   * page changes too, to keep the first item of the old page in view.
   */
  onPageSizeChange?: (pageSize: number) => void
  /**
   * The current page, starting at 1. Makes the Paginator controlled: pass `onPageChange` to update
   * it. It is kept between 1 and the last page.
   */
  page?: number
  /**
   * The number of items in a page, to work the pages out of **total**. Makes the page size
   * controlled: pass `onPageSizeChange` to update it.
   */
  pageSize?: number
  /**
   * Corners of the buttons.
   *
   * @default 'rounded'
   */
  shape?: Shape
  /**
   * Adds the buttons that go to the first and to the last page.
   *
   * @default false
   */
  showEdges?: boolean
  /**
   * Size of the buttons.
   *
   * @default 'md'
   */
  size?: Size
  /**
   * The number of items to page through. The pages are **total** divided by **pageSize**, and a
   * `PaginatorSummary` reads it. Without it the Paginator renders nothing.
   */
  total?: number
  /**
   * Visual variant. `solid` fills the current page and leaves the others flat, `outline` draws a
   * border on every button and tints the current one, and `ghost` has no border or fill: the
   * current page is only tinted. `unstyled` drops the Loica styles so you can bring your own; the
   * layout keeps working.
   *
   * @default 'solid'
   */
  variant?: PaginatorVariant
}

type PaginatorRootAttributes = Pick<
  HTMLAttributes<HTMLElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'hidden' | 'id' | 'title'
>

export type PaginatorProps = Omit<ComponentProps, 'index'> &
  PaginatorRootAttributes &
  PaginatorOwnProps

const createDefaultLabels = (locale: string): PaginatorLabels => {
  const numbers = new Intl.NumberFormat(locale)
  const format = (value: number): string => numbers.format(value)
  return {
    first: 'First page',
    last: 'Last page',
    next: 'Next page',
    page: (page, current) => (current ? `Page ${page}, current page` : `Page ${page}`),
    pageSize: 'Items per page',
    pagination: 'Pagination',
    previous: 'Previous page',
    summary: (from, to, total) => `${format(from)}–${format(to)} of ${format(total)}`,
  }
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max)

const buttonVariants: Record<
  PaginatorVariant,
  { current: PaginatorVariant; other: PaginatorVariant }
> = {
  ghost: { current: 'ghost', other: 'ghost' },
  outline: { current: 'outline', other: 'outline' },
  solid: { current: 'solid', other: 'ghost' },
  unstyled: { current: 'unstyled', other: 'unstyled' },
}

export const Paginator = forwardRef<HTMLElement, PaginatorProps>(
  (
    {
      'aria-label': ariaLabel,
      'aria-labelledby': labelledBy,
      children,
      className,
      colorScheme = 'primary',
      defaultPage = 1,
      defaultPageSize = 10,
      disabled = false,
      getHref,
      locale,
      onChange,
      onPageChange,
      onPageSizeChange,
      page: pageProp,
      pageSize: pageSizeProp,
      shape = 'rounded',
      showEdges = false,
      size = 'md',
      total,
      variant = 'solid',
      ...rest
    }: PaginatorProps,
    ref: ForwardedRef<HTMLElement>,
  ): ReactNode => {
    const [page, setPage] = useControllableState({
      defaultValue: defaultPage,
      onChange: onPageChange,
      value: pageProp,
    })
    const [pageSize, setSize] = useControllableState({
      defaultValue: defaultPageSize,
      onChange: onPageSizeChange,
      value: pageSizeProp,
    })
    const pages = total === undefined ? 0 : Math.max(1, Math.ceil(total / Math.max(pageSize, 1)))
    const isStyled = variant !== 'unstyled'
    const current = clamp(page, 1, Math.max(pages, 1))
    const language = useResolvedLocale(locale)
    const defaults = useMemo(() => createDefaultLabels(language), [language])
    const text = useLabels('paginator', defaults)
    const [root, setRoot] = useState<HTMLElement | null>(null)
    const rootRef = useMemo(() => mergeRefs(ref, setRoot), [ref])
    const shown = usePaginatorFit({ current, pages: Math.max(pages, 1), root })
    const entries = useMemo((): PaginatorEntry[] => {
      if (pages < 1) return []
      if (shown.onlyCurrent) return [current]
      return getPaginatorItems({
        boundaryCount: shown.boundaryCount,
        count: pages,
        page: current,
        siblingCount: shown.siblingCount,
      })
    }, [current, pages, shown.boundaryCount, shown.onlyCurrent, shown.siblingCount])
    const go = useCallback(
      (target: number): void => {
        if (target === current) return
        setPage(target)
        onChange?.({ page: target, pageSize })
      },
      [current, onChange, pageSize, setPage],
    )
    const setPageSize = useCallback(
      (next: number): void => {
        if (next === pageSize) return
        const nextPage = Math.floor(((current - 1) * pageSize) / next) + 1
        setSize(next)
        setPage(nextPage)
        onChange?.({ page: nextPage, pageSize: next })
      },
      [current, onChange, pageSize, setPage, setSize],
    )
    const context = useMemo(
      () => ({
        colorScheme,
        current,
        disabled,
        entries,
        getHref,
        go,
        isStyled,
        labels: text,
        pages,
        pageSize,
        setPageSize,
        shape,
        showEdges,
        size,
        total: total ?? 0,
        variants: buttonVariants[variant],
      }),
      [
        colorScheme,
        current,
        disabled,
        entries,
        getHref,
        go,
        isStyled,
        pages,
        pageSize,
        setPageSize,
        shape,
        showEdges,
        size,
        text,
        total,
        variant,
      ],
    )

    if (pages < 1) return null

    return (
      <PaginatorContext.Provider value={context}>
        <nav
          aria-label={ariaLabel ?? (labelledBy ? undefined : text.pagination)}
          aria-labelledby={labelledBy}
          className={joinClasses(
            isStyled && styles.paginator,
            isStyled && styles[variant],
            isStyled && styles[size],
            className,
          )}
          data-loica-paginator=""
          ref={rootRef}
          {...rest}
        >
          {children ?? <PaginatorList />}
        </nav>
      </PaginatorContext.Provider>
    )
  },
)

Paginator.displayName = 'Paginator'
