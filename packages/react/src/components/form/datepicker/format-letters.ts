import type { DatePickerLabels } from './datepicker-types'

type FormatLetters = Required<Pick<DatePickerLabels, 'formatDay' | 'formatMonth' | 'formatYear'>>

export const localizeFormat = (
  format: string,
  { formatDay, formatMonth, formatYear }: FormatLetters,
): string => {
  const letters: Record<string, string> = { dd: formatDay, mm: formatMonth, yyyy: formatYear }

  return format.replace(/yyyy|mm|dd/gi, (token) => {
    const key = token.toLowerCase()
    if (letters[key] === key) return token
    return token === token.toUpperCase() ? letters[key].toUpperCase() : letters[key]
  })
}
