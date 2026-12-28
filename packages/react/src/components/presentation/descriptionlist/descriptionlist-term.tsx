import type { ComponentPropsWithRef, ReactNode } from 'react'

export type DescriptionTermProps = ComponentPropsWithRef<'dt'>

/**
 * What a detail is about: the name of a field. It is a `dt`, in the muted color of the theme.
 *
 * @since 1.2
 */
export function DescriptionTerm(props: DescriptionTermProps): ReactNode {
  return <dt data-loica-description-term="" {...props} />
}
