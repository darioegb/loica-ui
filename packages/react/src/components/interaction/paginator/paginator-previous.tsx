import type { ReactNode } from 'react'
import { PaginatorEdge, type PaginatorEdgeProps } from './paginator-edge'

export type PaginatorPreviousProps = PaginatorEdgeProps

/** The button that goes to the previous page, or a link to it when the `Paginator` has `getHref`. */
export function PaginatorPrevious(props: PaginatorPreviousProps): ReactNode {
  return (
    <PaginatorEdge
      {...props}
      data-loica-paginator-previous=""
      edge="previous"
      part="PaginatorPrevious"
    />
  )
}
