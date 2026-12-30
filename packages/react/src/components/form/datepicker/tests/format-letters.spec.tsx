import { fireEvent, render, screen } from '@testing-library/react'
import { DatePicker, type DatePickerProps } from '..'
import { LocaleProvider, type LoicaMessages } from '../../../../locale'
import { de } from '../../../../locales/de'
import { es } from '../../../../locales/es'
import { fr } from '../../../../locales/fr'
import { it as italian } from '../../../../locales/it'
import { pt } from '../../../../locales/pt'

const renderIn = (
  locale: string,
  messages: LoicaMessages | undefined,
  props: Partial<DatePickerProps> = {},
): HTMLElement => {
  render(
    <LocaleProvider locale={locale} messages={messages}>
      <DatePicker onValueChange={vi.fn()} {...props} />
    </LocaleProvider>,
  )
  return screen.getByRole('textbox')
}

describe('DatePicker letters of the format', () => {
  it.each([
    ['es', es, 'dd/mm/aaaa'],
    ['pt', pt, 'dd/mm/aaaa'],
    ['fr', fr, 'jj/mm/aaaa'],
    ['it', italian, 'gg/mm/aaaa'],
    ['de', de, 'TT.MM.JJJJ'],
  ])('shows and describes the format in %s', (locale, messages, format) => {
    const input = renderIn(locale, messages)
    expect(input).toHaveAttribute('placeholder', format)
    expect(input.getAttribute('aria-describedby')).toBeTruthy()
    expect(input).toHaveAccessibleDescription(expect.stringContaining(format) as string)
  })

  it.each<[string, Partial<DatePickerProps>, string]>([
    ['a range', { range: true }, 'dd/mm/aaaa - dd/mm/aaaa'],
    ['a month', { picker: 'month' }, 'mm/aaaa'],
    ['a displayFormat', { displayFormat: 'yyyy-mm-dd' }, 'aaaa-mm-dd'],
    ['an uppercase displayFormat', { displayFormat: 'DD/MM/YYYY' }, 'DD/MM/AAAA'],
  ])('uses the letters in %s', (_, props, format) => {
    const input = renderIn('es', es, props)
    expect(input).toHaveAttribute('placeholder', format)
    expect(input).toHaveAccessibleDescription(`Formato: ${format}`)
  })

  it.each([undefined, { datePicker: { formatYear: undefined } }])(
    'keeps the displayFormat as written without the texts',
    (messages) => {
      expect(renderIn('es', messages, { displayFormat: 'dd/MM/YYYY' })).toHaveAttribute(
        'placeholder',
        'dd/MM/YYYY',
      )
    },
  )

  it('leaves the placeholder of the user alone', () => {
    expect(renderIn('es', es, { placeholder: 'yyyy' })).toHaveAttribute('placeholder', 'yyyy')
  })

  it('masks and reads what is typed as before', () => {
    const onValueChange = vi.fn()
    const input = renderIn('de', de, { onValueChange })

    fireEvent.change(input, { target: { value: '20122026' } })

    expect(input).toHaveValue('20.12.2026')
    expect(onValueChange).toHaveBeenCalledWith({ startDate: new Date(2026, 11, 20), endDate: null })
  })
})
