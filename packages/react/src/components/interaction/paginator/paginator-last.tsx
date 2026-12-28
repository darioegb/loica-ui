import type { ReactNode } from 'react'
import { PaginatorEdge, type PaginatorEdgeProps } from './paginator-edge'

export type PaginatorLastProps = PaginatorEdgeProps

/**
 * The button that goes to the last page, or a link to it when the `Paginator` has `getHref`. It is part of the default list when `showEdges` is set.
 */
export function PaginatorLast(props: PaginatorLastProps): ReactNode {
  return <PaginatorEdge {...props} data-loica-paginator-last="" edge="last" part="PaginatorLast" />
}
