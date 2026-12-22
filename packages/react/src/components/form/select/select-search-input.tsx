'use client'

import type { ChangeEvent, InputHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { useMemo } from 'react'
import { joinClasses } from '../../../overlay/class-names'
import { mergeRefs } from '../../../overlay/trigger'
import type { ComponentProps } from '../../../theme'
import { useSelectContentContext } from './select-content-context'
import { useSelectContext } from './select-context'
import styles from './select.module.css'
import { Styles } from '../../../overlay/styles'

type SelectSearchInputRootAttributes = Pick<InputHTMLAttributes<HTMLInputElement>, 'placeholder'>

export type SelectSearchInputProps = Omit<ComponentProps, 'index'> &
  SelectSearchInputRootAttributes &
  RefAttributes<HTMLInputElement>

/** The search input. */
export function SelectSearchInput({
  className,
  placeholder,
  ref,
  style,
}: SelectSearchInputProps): ReactNode {
  const context = useSelectContext('SelectSearchInput')
  const content = useSelectContentContext('SelectSearchInput')
  const { setSearch } = content
  const mergedRef = useMemo(() => mergeRefs<HTMLInputElement>(setSearch, ref), [ref, setSearch])

  return (
    <>
      <Styles of={styles} />
      <input
        aria-activedescendant={context.activeId}
        aria-autocomplete="list"
        aria-controls={context.listboxId}
        aria-expanded={context.open}
        aria-label={context.labels.search}
        autoComplete="off"
        className={joinClasses(context.isStyled && styles.searchInput, className)}
        data-loica-select-search-input=""
        onChange={(event: ChangeEvent<HTMLInputElement>) => context.setQuery(event.target.value)}
        onKeyDown={(event) => context.onListKeyDown(event, true)}
        placeholder={placeholder ?? content.searchPlaceholder}
        ref={mergedRef}
        role="combobox"
        spellCheck={false}
        style={style}
        type="text"
        value={context.query}
      />
    </>
  )
}
