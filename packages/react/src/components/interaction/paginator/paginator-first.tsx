import type { ReactNode } from 'react'
import { PaginatorEdge, type PaginatorEdgeProps } from './paginator-edge'

export type PaginatorFirstProps = PaginatorEdgeProps

/**
 * The button that goes to the first page, or a link to it when the `Paginator` has `getHref`. It is part of the default list when `showEdges` is set.
 */
export function PaginatorFirst(props: PaginatorFirstProps): ReactNode {
  return (
    <PaginatorEdge {...props} data-loica-paginator-first="" edge="first" part="PaginatorFirst" />
  )
}
