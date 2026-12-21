'use client'

import type { ReactNode } from 'react'
import { SelectLoading, type SelectLoadingProps } from '../select/select-loading'
import { useAutocompleteContext } from './autocomplete-context'

export type AutocompleteLoadingProps = SelectLoadingProps

/**
 * The `Loader` of the list, only while the `Autocomplete` is `loading`. Its `children` replace the
 * loader. It is the `SelectLoading`, so it carries its `data-loica-select-loading` attribute.
 * @since 1.5
 */
export function AutocompleteLoading(props: AutocompleteLoadingProps): ReactNode {
  useAutocompleteContext('AutocompleteLoading')
  return <SelectLoading {...props} />
}
