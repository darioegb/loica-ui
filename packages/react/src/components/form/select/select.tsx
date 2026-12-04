'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Placement } from '../../../overlay'
import { useLabels, useResolvedLocale } from '../../../locale/locale-provider'
import { useOpenState } from '../../../overlay/use-open-state'
import { useSelectionState } from '../../../overlay/use-selection-state'
import type { ColorScheme, Shape, Size } from '../../../theme'
import {
  SelectContext,
  type SelectLabelling,
  type SelectedOption,
  type SelectLabels,
  type SelectOptionRecord,
  type SelectVariant,
} from './select-context'
import { hasPart } from '../../../overlay/has-part'
import { SelectContent } from './select-content'
import { createDefaultLabels } from './select-labels'
import { SelectOption } from './select-option'
import { SelectTrigger } from './select-trigger'
import { useSelectKeyboard } from './use-select-keyboard'
import { useSelectRegistry } from './use-select-registry'

interface SelectBaseProps {
  /**
   * Ids of the elements that describe the select. A `Field` adds its helper text and its error.
   */
  'aria-describedby'?: string
  /**
   * Marks the value as invalid, and the field draws its border with the error color. A `Field` sets
   * it.
   */
  'aria-invalid'?: boolean | 'true' | 'false'
  /**
   * The name of the select, given to the `SelectTrigger` it draws when it has `options`. Inside a
   * `Field` the label names it.
   */
  'aria-label'?: string
  /** Id of the element that names the select, given to the `SelectTrigger` it draws for `options`. */
  'aria-labelledby'?: string
  /** The `SelectTrigger` and the `SelectContent`. Optional when the select has `options`. */
  children?: ReactNode
  /**
   * Class of the `SelectTrigger` the select draws for `options`, since the select renders no element
   * of its own. It has no effect when you write your own `SelectTrigger`: give it the class there.
   * @since 1.7
   */
  className?: string
  /**
   * Shows a button to clear the value, and lets <kbd>Backspace</kbd> clear a single value.
   * @default false
   */
  clearable?: boolean
  /**
   * Whether choosing an option closes the list: `true` for one value and `false` for several.
   * @default true
   */
  closeOnSelect?: boolean
  /**
   * Color of the focus ring, from the theme palette (custom schemes included).
   * @default 'secondary'
   */
  colorScheme?: ColorScheme
  /**
   * Whether the list is open at first, for an uncontrolled select.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Disables the select.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether the select hides the options that don't match the search. Turn it off when the options
   * already come filtered, as in a search on a server, and the list shows the ones you pass. The
   * select then remembers the text of the chosen options, so they stay in the field when the next
   * results don't have them.
   * @default true
   * @since 1.4
   */
  filter?: boolean
  /**
   * Opens on the opposite side when there is no room on the one asked for.
   * @default true
   */
  flip?: boolean
  /** Id of the button of the trigger. A `Field` sets it, to link its label to the select. */
  id?: string
  /**
   * Shows a `Loader` in the list and marks it busy, while the options arrive. The options you
   * already have stay in the list, and the empty message waits.
   * @default false
   * @since 1.4
   */
  loading?: boolean
  /**
   * Name of the field in a form. The select adds hidden inputs with the chosen values: one for a
   * single value, one for each value when it is `multiple`.
   */
  name?: string
  /**
   * Distance in pixels between the field and the list.
   * @default 4
   */
  offset?: number
  /** Called with the new state when the list opens or closes. */
  onOpenChange?: (open: boolean) => void
  /**
   * Called with the text of the search each time it changes, and with an empty string when the list
   * closes. Needs `searchable`. Search on a server with it, and turn off `filter`; wait for the user
   * to stop typing with `useDebounce`.
   * @since 1.4
   */
  onSearchChange?: (query: string) => void
  /** Whether the list is open, for a controlled select. Pair it with `onOpenChange`. */
  open?: boolean
  /**
   * The options as data, so the select can be written without children:
   * `<Select aria-label="Fruit" options={[{ value: 'apple', label: 'Apple' }]} />`. The select draws a
   * `SelectTrigger` and a `SelectContent` with a `SelectOption` for each one, unless you give it
   * your own as children. The chosen option is then in the HTML the server renders, which an option
   * written as a child is not: it registers when the page loads.
   */
  options?: readonly SelectOptionData[]
  /**
   * Where the list opens, relative to the field.
   * @default 'bottom-start'
   */
  placement?: Placement
  /** What the `SelectTrigger` drawn for `options` shows when nothing is chosen. */
  placeholder?: ReactNode
  /**
   * The value is shown and focusable, but the list does not open.
   * @default false
   */
  readOnly?: boolean
  /**
   * Marks the select as required for assistive technology.
   * @default false
   */
  required?: boolean
  /**
   * Adds a search box to the list that filters the options as the user types, ignoring case and
   * accents, with the `locale` of the `LocaleProvider`. Typing on the closed trigger opens it with
   * that text.
   * @default false
   */
  searchable?: boolean
  /**
   * Shape of the `outline` field.
   * @default 'rounded'
   */
  shape?: Shape
  /**
   * Slides the list along its side to keep it inside the screen.
   * @default true
   */
  shift?: boolean
  /**
   * Height and text size of the field.
   * @default 'md'
   */
  size?: Size
  /**
   * Style of the `SelectTrigger` the select draws for `options`, applied last so it can override the
   * CSS variables of the field. It has no effect when you write your own `SelectTrigger`.
   * @since 1.7
   */
  style?: CSSProperties
  /**
   * Visual variant, the same ones as `Input`. `unstyled` drops the Loica styles so you can bring
   * your own.
   * @default 'outline'
   */
  variant?: SelectVariant
}

interface SelectSingleProps {
  /**
   * The value of an uncontrolled select at first: a string, or an array of strings when it is
   * `multiple`.
   */
  defaultValue?: string
  /**
   * Lets the user choose several options. The list stays open after each choice and the trigger
   * shows the chosen options as chips.
   * @default false
   */
  multiple?: false
  /**
   * Called with the new value: a string, or an array of strings when it is `multiple`. It is an
   * empty string, or an empty array, when the value is cleared.
   */
  onValueChange?: (value: string) => void
  /**
   * The value of a controlled select: the `value` of the chosen option, or an array of them when
   * it is `multiple`. Pair it with `onValueChange`.
   */
  value?: string
}

interface SelectMultipleProps {
  /**
   * The value of an uncontrolled select at first: a string, or an array of strings when it is
   * `multiple`.
   */
  defaultValue?: string[]
  /**
   * Lets the user choose several options. The list stays open after each choice and the trigger
   * shows the chosen options as chips.
   */
  multiple: true
  /**
   * Called with the new value: a string, or an array of strings when it is `multiple`. It is an
   * empty string, or an empty array, when the value is cleared.
   */
  onValueChange?: (value: string[]) => void
  /**
   * The value of a controlled select: the `value` of the chosen option, or an array of them when it
   * is `multiple`. Pair it with `onValueChange`.
   */
  value?: string[]
}

/** An option of the `options` prop of a `Select`. */
export interface SelectOptionData {
  /** A second line of text under the option. */
  description?: ReactNode
  /** Makes the option impossible to choose. */
  disabled?: boolean
  /** An icon or an image before the text. */
  icon?: ReactNode
  /** The text of the option. */
  label: string
  /** The value the option gives to the select. */
  value: string
}

function withOptions(
  children: ReactNode,
  options: readonly SelectOptionData[] | undefined,
  trigger: Pick<
    SelectBaseProps,
    'aria-label' | 'aria-labelledby' | 'className' | 'placeholder' | 'style'
  >,
): ReactNode {
  if (!options) return children
  return (
    <>
      {hasPart(children, [SelectTrigger]) ? null : (
        <SelectTrigger
          aria-label={trigger['aria-label']}
          aria-labelledby={trigger['aria-labelledby']}
          className={trigger.className}
          placeholder={trigger.placeholder}
          style={trigger.style}
        />
      )}
      {children}
      {hasPart(children, [SelectContent]) ? null : (
        <SelectContent>
          {options.map(({ description, disabled, icon, label, value }) => (
            <SelectOption
              description={description}
              disabled={disabled}
              icon={icon}
              key={value}
              label={label}
              value={value}
            />
          ))}
        </SelectContent>
      )}
    </>
  )
}

/** What the server can show of the options given as data, since the options in `children` register after mount. */
function recordsOf(
  data: readonly SelectOptionData[] | undefined,
): ReadonlyMap<string, SelectOptionRecord> {
  return new Map(
    (data ?? []).map(({ disabled, icon, label, value }) => [
      value,
      { disabled: Boolean(disabled), icon, label, value },
    ]),
  )
}

export type SelectProps = SelectBaseProps & (SelectMultipleProps | SelectSingleProps)

function nextSelection(
  selected: readonly string[],
  value: string,
  multiple: boolean,
): string[] | undefined {
  if (!multiple) return value === selected[0] ? undefined : [value]
  return selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]
}

function initialSelection(defaultValue: string | string[] | undefined): string[] {
  if (Array.isArray(defaultValue)) return defaultValue
  return defaultValue ? [defaultValue] : []
}

export function Select({
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  children,
  className,
  clearable = false,
  closeOnSelect,
  colorScheme = 'secondary',
  defaultOpen = false,
  defaultValue,
  disabled = false,
  filter = true,
  flip = true,
  id,
  loading = false,
  multiple = false,
  name,
  offset = 4,
  onOpenChange,
  onSearchChange,
  onValueChange,
  open: openProp,
  options: optionsData,
  placeholder,
  placement = 'bottom-start',
  readOnly = false,
  required = false,
  searchable = false,
  shape = 'rounded',
  shift = true,
  size = 'md',
  style,
  value,
  variant = 'outline',
}: Readonly<SelectProps>): ReactNode {
  const generatedId = useId()
  const baseId = id ?? generatedId
  const [trigger, setTrigger] = useState<HTMLElement | null>(null)
  const [listbox, setListbox] = useState<HTMLElement | null>(null)
  const [labelling, setLabelling] = useState<SelectLabelling>({})
  const [open, setOpenState] = useOpenState({
    defaultOpen,
    onOpenChange,
    open: openProp,
  })
  const { commit, selected } = useSelectionState({
    defaultValue,
    multiple,
    onValueChange,
    value,
  })
  const { options, register } = useSelectRegistry()
  const locale = useResolvedLocale()
  const defaults = useMemo(() => createDefaultLabels(locale), [locale])
  const merged = useLabels('select', defaults)
  const text = useMemo<SelectLabels>(
    () => ({
      clear: merged.clear,
      empty: merged.empty,
      overflow: merged.overflow,
      remove: merged.remove,
      search: merged.search,
    }),
    [merged.clear, merged.empty, merged.overflow, merged.remove, merged.search],
  )
  const canEdit = !disabled && !readOnly
  const shouldClose = closeOnSelect ?? !multiple

  const setOpen = useCallback(
    (next: boolean): void => {
      if (!next || canEdit) setOpenState(next)
    },
    [canEdit, setOpenState],
  )

  const focusCombobox = useCallback((): void => {
    trigger?.querySelector<HTMLElement>('[role="combobox"]')?.focus()
  }, [trigger])

  const close = useCallback(
    (returnFocus: boolean): void => {
      setOpenState(false)
      if (returnFocus) focusCombobox()
    },
    [focusCombobox, setOpenState],
  )

  const select = useCallback(
    (next: string): void => {
      if (!canEdit) return
      const result = nextSelection(selected, next, multiple)
      if (result) commit(result)
      if (shouldClose) close(true)
    },
    [canEdit, close, commit, multiple, selected, shouldClose],
  )

  const isControlled = value !== undefined
  useEffect(() => {
    const form = trigger?.closest('form')
    if (!form || isControlled) return undefined
    const reset = (): void => commit(initialSelection(defaultValue))
    form.addEventListener('reset', reset)
    return () => form.removeEventListener('reset', reset)
  }, [commit, defaultValue, isControlled, trigger])

  // The clear button and the chip of a removed option unmount, so focus moves to the combobox.
  const clear = useCallback((): void => {
    if (!canEdit || selected.length === 0) return
    commit([])
    focusCombobox()
  }, [canEdit, commit, focusCombobox, selected])

  const remove = useCallback(
    (item: string): void => {
      if (!canEdit) return
      commit(selected.filter((current) => current !== item))
      focusCombobox()
    },
    [canEdit, commit, focusCombobox, selected],
  )

  const clearLast = useCallback((): void => {
    if (!canEdit || selected.length === 0) return
    commit(multiple ? selected.slice(0, -1) : [])
  }, [canEdit, commit, multiple, selected])

  const isSelected = useCallback((item: string): boolean => selected.includes(item), [selected])

  const { activeId, onListKeyDown, query, setActiveId, setQuery } = useSelectKeyboard({
    canEdit,
    canRemove: canEdit && (multiple || clearable),
    clearLast,
    close,
    commit: (next) => commit([next]),
    listbox,
    locale,
    multiple,
    open,
    openList: () => setOpen(true),
    options,
    searchable,
    select,
    selected,
  })

  const fromData = useMemo(() => recordsOf(optionsData), [optionsData])
  const known = useRef(new Map<string, SelectedOption>())
  const chosen = useMemo(() => {
    const remembered = new Map<string, SelectedOption>()
    const found = selected.flatMap((item) => {
      const option =
        options.find((record) => record.value === item) ??
        fromData.get(item) ??
        (filter ? undefined : known.current.get(item))
      if (option) remembered.set(item, option)
      return option ?? []
    })
    known.current = remembered
    return found
  }, [filter, fromData, options, selected])

  const searched = useRef(query)
  const latestSearchChange = useRef(onSearchChange)
  latestSearchChange.current = onSearchChange
  useEffect(() => {
    if (searched.current === query) return
    searched.current = query
    latestSearchChange.current?.(query)
  }, [query])

  const context = useMemo(
    () => ({
      activeId,
      canClear: clearable && canEdit,
      clear,
      close,
      colorScheme,
      controlId: baseId,
      describedBy,
      disabled,
      filter,
      flip,
      invalid: ariaInvalid === true || ariaInvalid === 'true',
      isSelected,
      isStyled: variant !== 'unstyled',
      labelling,
      labels: text,
      listboxId: `${baseId}-listbox`,
      loading,
      locale,
      multiple,
      name,
      offset,
      onListKeyDown,
      open,
      options,
      placement,
      query,
      readOnly,
      register,
      remove,
      required,
      searchable,
      select,
      selected,
      selectedOptions: chosen,
      setActiveId,
      setLabelling,
      setListbox,
      setOpen,
      setQuery,
      setTrigger,
      shape,
      shift,
      size,
      trigger,
      variant,
    }),
    [
      activeId,
      ariaInvalid,
      baseId,
      canEdit,
      chosen,
      clear,
      clearable,
      close,
      colorScheme,
      describedBy,
      disabled,
      filter,
      flip,
      isSelected,
      labelling,
      loading,
      locale,
      multiple,
      name,
      offset,
      onListKeyDown,
      open,
      options,
      placement,
      query,
      readOnly,
      register,
      remove,
      required,
      searchable,
      select,
      selected,
      setActiveId,
      setOpen,
      setQuery,
      shape,
      shift,
      size,
      text,
      trigger,
      variant,
    ],
  )

  return (
    <SelectContext.Provider value={context}>
      {withOptions(children, optionsData, {
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledby,
        className,
        placeholder,
        style,
      })}
    </SelectContext.Provider>
  )
}

Select.displayName = 'Select'
