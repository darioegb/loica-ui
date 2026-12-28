import type { ReactNode } from 'react'
import { PaginatorEdge, type PaginatorEdgeProps } from './paginator-edge'

export type PaginatorNextProps = PaginatorEdgeProps

/** The button that goes to the next page, or a link to it when the `Paginator` has `getHref`. */
export function PaginatorNext(props: PaginatorNextProps): ReactNode {
  return <PaginatorEdge {...props} data-loica-paginator-next="" edge="next" part="PaginatorNext" />
}
