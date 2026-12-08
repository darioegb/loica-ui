import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import { Input } from '..'
import type { MaskDefinition } from '../../../../hooks/use-mask'
import { applyMask } from '../../../../hooks/use-mask'

interface Values {
  email: string
}

function SignupForm({ onSubmit }: { onSubmit: (values: Values) => void }): React.ReactNode {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>()

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event)
      }}
    >
      <Input
        aria-describedby="email-error"
        aria-invalid={Boolean(errors.email)}
        placeholder="Email"
        type="email"
        {...register('email', { required: 'Email is required' })}
      />
      {errors.email ? <p id="email-error">{errors.email.message}</p> : null}
      <button type="submit">Submit</button>
    </form>
  )
}

function AddonForm({ onSubmit }: { onSubmit: (values: Values) => void }): React.ReactNode {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>()

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event)
      }}
    >
      <Input
        addonBefore="@"
        aria-describedby="email-error"
        aria-invalid={Boolean(errors.email)}
        placeholder="Email"
        type="email"
        {...register('email', { required: 'Email is required' })}
      />
      {errors.email ? <p id="email-error">{errors.email.message}</p> : null}
      <button type="submit">Submit</button>
    </form>
  )
}

const submit = (): void => {
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }))
}

describe('Input with react-hook-form', () => {
  it('shows the error and focuses the input when a rule fails', async () => {
    const onSubmit = vi.fn()
    render(<SignupForm onSubmit={onSubmit} />)

    submit()

    const input = screen.getByPlaceholderText('Email')
    await waitFor(() => {
      expect(input).toHaveAccessibleDescription('Email is required')
    })
    expect(onSubmit).not.toHaveBeenCalled()
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('submits the typed value', async () => {
    const onSubmit = vi.fn()
    render(<SignupForm onSubmit={onSubmit} />)

    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'ada@example.com' } })
    submit()

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ email: 'ada@example.com' }, expect.anything())
    })
  })

  it('registers an Input that has an addon', async () => {
    const onSubmit = vi.fn()
    render(<AddonForm onSubmit={onSubmit} />)

    submit()

    const input = screen.getByPlaceholderText('Email')
    await waitFor(() => {
      expect(input).toHaveAccessibleDescription('Email is required')
    })
    expect(onSubmit).not.toHaveBeenCalled()
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-invalid', 'true')

    fireEvent.change(input, { target: { value: 'ada@example.com' } })
    submit()

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ email: 'ada@example.com' }, expect.anything())
    })
  })
})

interface CuitValues {
  cuit: string
}

const formatDni = (value: string): string => {
  const digits = value.replace(/\D/g, '')
  return applyMask(digits, digits.length > 7 ? '##.###.###' : '#.###.###')
}

function MaskedForm({
  mask,
  onSubmit,
}: {
  mask: MaskDefinition
  onSubmit: (values: CuitValues) => void
}): React.ReactNode {
  const { register, handleSubmit, reset } = useForm<CuitValues>({
    defaultValues: { cuit: '20123456789' },
  })

  return (
    <form
      noValidate
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event)
      }}
    >
      <Input data-testid="cuit" mask={mask} {...register('cuit')} />
      <button onClick={() => reset({ cuit: '27111111112' })} type="button">
        Reset
      </button>
      <button type="submit">Submit</button>
    </form>
  )
}

describe('Input with a mask and react-hook-form', () => {
  const field = (): HTMLInputElement => screen.getByTestId<HTMLInputElement>('cuit')

  it('shows the default values of the form formatted', () => {
    render(<MaskedForm mask="##-########-#" onSubmit={vi.fn()} />)
    expect(field()).toHaveValue('20-12345678-9')
  })

  it('formats the value a reset writes on the next render', () => {
    const { rerender } = render(<MaskedForm mask="##-########-#" onSubmit={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    rerender(<MaskedForm mask="##-########-#" onSubmit={vi.fn()} />)
    expect(field()).toHaveValue('27-11111111-2')
  })

  it('submits the masked value of what the user types', async () => {
    const onSubmit = vi.fn()
    render(<MaskedForm mask="##-########-#" onSubmit={onSubmit} />)

    fireEvent.change(field(), { target: { value: '30711111119' } })
    submit()

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })
    expect(onSubmit.mock.calls[0][0]).toEqual({ cuit: '30-71111111-9' })
  })

  it('takes a function that formats a value with no fixed pattern', async () => {
    const onSubmit = vi.fn()
    render(<MaskedForm mask={formatDni} onSubmit={onSubmit} />)

    fireEvent.change(field(), { target: { value: '1234567' } })
    expect(field()).toHaveValue('1.234.567')
    fireEvent.change(field(), { target: { value: '12345678' } })
    expect(field()).toHaveValue('12.345.678')
    submit()

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })
    expect(onSubmit.mock.calls[0][0]).toEqual({ cuit: '12.345.678' })
  })
})
