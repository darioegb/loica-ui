import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import {
  ColorPicker,
  FileUpload,
  NumberInput,
  PinInput,
  Radio,
  RadioGroup,
  Rating,
  SegmentedControl,
  Slider,
  TimePicker,
} from '..'

function renderInForm(node: ReactNode): {
  form: HTMLFormElement
  rerender: (node: ReactNode) => void
} {
  const { container, rerender } = render(<form>{node}</form>)
  return {
    form: container.querySelector('form') as HTMLFormElement,
    rerender: (next) => rerender(<form>{next}</form>),
  }
}

const sent = (form: HTMLFormElement, name: string): FormDataEntryValue | null =>
  new FormData(form).get(name)
const reset = (form: HTMLFormElement): void => act(() => form.reset())

describe('a form reset', () => {
  it('brings a RadioGroup back to its default, and keeps it there when it renders again', async () => {
    const group = (
      <RadioGroup aria-label="Plan" defaultValue="free" name="plan">
        <Radio aria-label="Free" value="free" />
        <Radio aria-label="Pro" value="pro" />
      </RadioGroup>
    )
    const { form, rerender } = renderInForm(group)
    await userEvent.click(screen.getByRole('radio', { name: 'Pro' }))
    reset(form)
    rerender(group)
    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked()
    expect(sent(form, 'plan')).toBe('free')
  })

  it('brings a SegmentedControl back to its default', async () => {
    const control = (
      <SegmentedControl
        aria-label="View"
        defaultValue="day"
        name="view"
        options={[{ value: 'day' }, { value: 'week' }]}
      />
    )
    const { form, rerender } = renderInForm(control)
    await userEvent.click(screen.getByRole('radio', { name: 'week' }))
    reset(form)
    rerender(control)
    expect(screen.getByRole('radio', { name: 'day' })).toBeChecked()
    expect(sent(form, 'view')).toBe('day')
  })

  it('brings a Rating back to its default, with the stars it shows', async () => {
    const { form } = renderInForm(<Rating aria-label="Score" defaultValue={2} name="score" />)
    await userEvent.click(screen.getAllByRole('radio')[3])
    await userEvent.unhover(screen.getByRole('radiogroup'))
    reset(form)
    const states = Array.from(form.querySelectorAll('[data-loica-rating-item]'), (item) =>
      item.getAttribute('data-state'),
    )
    expect(states).toEqual(['full', 'full', 'empty', 'empty', 'empty'])
    expect(sent(form, 'score')).toBe('2')
  })

  it('brings a Slider back to its default', () => {
    const { form } = renderInForm(<Slider aria-label="Volume" defaultValue={20} name="volume" />)
    fireEvent.change(screen.getByRole('slider'), { target: { value: '60' } })
    expect(sent(form, 'volume')).toBe('60')
    reset(form)
    expect(screen.getByRole('slider')).toHaveValue('20')
    expect(sent(form, 'volume')).toBe('20')
  })

  it('brings a PinInput back to its default', async () => {
    const { form } = renderInForm(
      <PinInput aria-label="Code" defaultValue="12" length={4} name="code" />,
    )
    await userEvent.click(screen.getAllByRole('textbox')[2])
    await userEvent.keyboard('9')
    reset(form)
    expect(screen.getAllByRole('textbox').map((cell) => (cell as HTMLInputElement).value)).toEqual([
      '1',
      '2',
      '',
      '',
    ])
    expect(sent(form, 'code')).toBe('12')
  })

  it('brings a NumberInput back to its default, also while the user is typing', async () => {
    const { form } = renderInForm(
      <NumberInput aria-label="Amount" defaultValue={1} name="amount" />,
    )
    const input = screen.getByRole('spinbutton')
    await userEvent.clear(input)
    await userEvent.type(input, '1.')
    reset(form)
    expect(input).toHaveValue('1')
    expect(sent(form, 'amount')).toBe('1')
  })

  it('brings a TimePicker back to its default', async () => {
    const { form } = renderInForm(
      <TimePicker aria-label="Start" defaultValue="09:30" name="start" />,
    )
    const input = screen.getByRole('textbox', { name: 'Start' })
    await userEvent.clear(input)
    await userEvent.type(input, '11:15')
    await userEvent.tab()
    reset(form)
    expect(input).toHaveValue('09:30')
    expect(sent(form, 'start')).toBe('09:30')
  })

  it('brings a ColorPicker back to its default', async () => {
    const { form } = renderInForm(
      <ColorPicker aria-label="Brand" defaultValue="#ff0000" name="brand" />,
    )
    const input = screen.getByRole('textbox', { name: 'Brand' })
    await userEvent.clear(input)
    await userEvent.type(input, '#00ff00')
    await userEvent.tab()
    reset(form)
    expect(input).toHaveValue('#ff0000')
    expect(sent(form, 'brand')).toBe('#ff0000')
  })

  it('empties a FileUpload and its rejections', async () => {
    const { form } = renderInForm(
      <FileUpload accept=".txt" aria-label="Files" multiple name="files" />,
    )
    const input = form.querySelector('input[type=file]') as HTMLInputElement
    await userEvent.upload(input, [new File(['a'], 'notes.txt', { type: 'text/plain' })])
    fireEvent.change(input, {
      target: { files: [new File(['b'], 'photo.png', { type: 'image/png' })] },
    })
    expect(screen.getByText('notes.txt')).toBeInTheDocument()
    expect(screen.getByText(/photo\.png/)).toBeInTheDocument()
    reset(form)
    expect(screen.queryByText('notes.txt')).toBeNull()
    expect(screen.queryByText(/photo\.png/)).toBeNull()
  })

  it('tells the app the value went back to the default', () => {
    const onValueChange = vi.fn()
    const { form } = renderInForm(
      <Slider aria-label="Volume" defaultValue={20} name="volume" onValueChange={onValueChange} />,
    )
    fireEvent.change(screen.getByRole('slider'), { target: { value: '60' } })
    reset(form)
    expect(onValueChange).toHaveBeenLastCalledWith(20)
  })

  it('leaves a controlled control alone: its owner decides', () => {
    const onValueChange = vi.fn()
    const { form } = renderInForm(
      <>
        <Slider aria-label="Volume" name="volume" onValueChange={onValueChange} value={60} />
        <RadioGroup aria-label="Plan" defaultValue="free" name="plan" value="pro">
          <Radio aria-label="Free" value="free" />
          <Radio aria-label="Pro" value="pro" />
        </RadioGroup>
      </>,
    )
    reset(form)
    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.getByRole('slider')).toHaveValue('60')
  })
})
