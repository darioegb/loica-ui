'use client'

import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { getPaginatorItems } from './paginator-range'

interface FitOptions {
  current: number
  pages: number
  root: HTMLElement | null
}

interface Fit {
  boundaryCount: number
  onlyCurrent: boolean
  siblingCount: number
}

const MAX_BOUNDARY = 1
const MAX_SIBLINGS = 1

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const width = (element: Element): number => element.getBoundingClientRect().width

const gapOf = (element: Element): number =>
  Number.parseFloat(getComputedStyle(element).columnGap) || 0

/**
 * The most entries the list can show without the row wrapping, from the width the list has left
 * after the other parts (the page size, the summary) and from what a button takes today.
 */
const roomForEntries = (root: HTMLElement): number | undefined => {
  const list = root.querySelector('[data-loica-paginator-list]')
  if (!list) return undefined
  const items = Array.from(list.querySelectorAll(':scope > [data-loica-paginator-item]'))
  const fixed = items.filter(
    (item) => !item.querySelector('[data-loica-paginator-page], [data-loica-paginator-ellipsis]'),
  ).length
  if (items.length === fixed || root.clientWidth === 0) return undefined

  const listGap = gapOf(list)
  const row = items.reduce((sum, item) => sum + width(item), 0)
  const unit = row / items.length + listGap
  const others = Array.from(root.children).filter((child) => child !== list)
  const taken = others.reduce((sum, child) => sum + width(child), 0) + gapOf(root) * others.length
  const available = root.clientWidth - taken
  const estimate = Math.floor((available + listGap) / unit) - fixed
  // clientWidth is rounded but the buttons measure fractions, so a root sized to its content looks a
  // little short; a row that fits keeps what it has, or every measure would drop a page.
  const fits = row + listGap * (items.length - 1) <= available + 0.5
  return fits ? Math.max(estimate, items.length - fixed) : estimate
}

const pickFit = ({ current, pages }: Pick<FitOptions, 'current' | 'pages'>, room: number): Fit => {
  let best: Fit & { count: number } | undefined
  for (let siblings = MAX_SIBLINGS; siblings >= 0; siblings -= 1) {
    for (let boundary = MAX_BOUNDARY; boundary >= 0; boundary -= 1) {
      const count = getPaginatorItems({
        boundaryCount: boundary,
        count: pages,
        page: current,
        siblingCount: siblings,
      }).length
      const better =
        !best ||
        count > best.count ||
        (count === best.count && boundary > best.boundaryCount)
      if (count <= room && better) {
        best = { boundaryCount: boundary, count, onlyCurrent: false, siblingCount: siblings }
      }
    }
  }
  return best ?? { boundaryCount: 0, onlyCurrent: true, siblingCount: 0 }
}

/**
 * The page numbers stay on one row. It shows the current page, one on each side and the first and
 * the last, and when the list has no room for them it shows fewer pages, down to the current one with no ellipsis. It measures the rendered buttons, so it does nothing
 * until it is in the page.
 */
export function usePaginatorFit(options: FitOptions): Fit {
  const { current, pages, root } = options
  const [fit, setFit] = useState<Fit | null>(null)

  const measure = useCallback((): void => {
    if (!root) return
    const room = roomForEntries(root)
    if (room === undefined) return
    const next = pickFit({ current, pages }, room)
    setFit((previous) =>
      previous?.boundaryCount === next.boundaryCount &&
      previous.onlyCurrent === next.onlyCurrent &&
      previous.siblingCount === next.siblingCount
        ? previous
        : next,
    )
  }, [current, pages, root])

  useIsomorphicLayoutEffect(measure, [measure])

  useEffect(() => {
    if (!root || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [measure, root])

  return fit ?? { boundaryCount: MAX_BOUNDARY, onlyCurrent: false, siblingCount: MAX_SIBLINGS }
}
