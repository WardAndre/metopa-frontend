import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import Input from './Input'

describe('Input', () => {
  it('renders an accessible text input', () => {
    render(<Input label="Nome de usuário" />)

    const input = screen.getByRole('textbox', {
      name: 'Nome de usuário',
    })

    expect(input).toBeEnabled()
    expect(input).toHaveAttribute('type', 'text')
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).not.toHaveAttribute('aria-describedby')
  })

  it('generates unique identifiers for different inputs', () => {
    render(
      <>
        <Input label="Nome de usuário" />
        <Input label="E-mail" />
      </>,
    )

    const username = screen.getByLabelText('Nome de usuário')
    const email = screen.getByLabelText('E-mail')

    expect(username.id).not.toBe('')
    expect(email.id).not.toBe('')
    expect(username.id).not.toBe(email.id)
  })

  it('supports explicit identifiers and native refs', () => {
    const ref = createRef<HTMLInputElement>()

    render(<Input id="username" label="Nome de usuário" ref={ref} />)

    const input = screen.getByLabelText('Nome de usuário')

    expect(input).toHaveAttribute('id', 'username')
    expect(ref.current).toBe(input)
  })

  it('associates descriptions and errors with the input', () => {
    render(
      <>
        <p id="external-help">Informação adicional.</p>

        <Input
          id="email"
          label="E-mail"
          description="Informe seu e-mail."
          error="E-mail inválido."
          aria-describedby="external-help"
        />
      </>,
    )

    const input = screen.getByRole('textbox', { name: 'E-mail' })

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'external-help email-description email-error')
    expect(input).toHaveAccessibleDescription(
      'Informação adicional. Informe seu e-mail. Erro: E-mail inválido.',
    )
  })

  it('supports required and disabled states', async () => {
    const user = userEvent.setup()

    render(<Input label="Nome de usuário" required disabled />)

    const input = screen.getByRole('textbox', {
      name: 'Nome de usuário',
    })

    expect(input).toBeRequired()
    expect(input).toBeDisabled()

    await user.type(input, 'metopa')

    expect(input).toHaveValue('')
  })

  it('supports additional native input properties', () => {
    render(
      <Input
        label="Senha"
        type="password"
        name="password"
        autoComplete="current-password"
        placeholder="Sua senha"
        className="custom-input"
        aria-invalid="true"
      />,
    )

    const input = screen.getByLabelText('Senha')

    expect(input).toHaveAttribute('type', 'password')
    expect(input).toHaveAttribute('name', 'password')
    expect(input).toHaveAttribute('autocomplete', 'current-password')
    expect(input).toHaveAttribute('placeholder', 'Sua senha')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveClass('custom-input')
  })

  it('supports uncontrolled input interactions', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<Input label="Nome de usuário" defaultValue="metopa" onChange={onChange} />)

    const input = screen.getByRole('textbox', {
      name: 'Nome de usuário',
    })

    await user.type(input, '123')

    expect(input).toHaveValue('metopa123')
    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it('supports controlled input values', () => {
    const onChange = vi.fn()

    const { rerender } = render(<Input label="Busca" value="Metopa" onChange={onChange} />)

    const input = screen.getByRole('textbox', { name: 'Busca' })

    expect(input).toHaveValue('Metopa')

    rerender(<Input label="Busca" value="Narrativas visuais" onChange={onChange} />)

    expect(input).toHaveValue('Narrativas visuais')
  })
})
