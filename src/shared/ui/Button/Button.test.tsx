import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('renders an accessible button', () => {
    render(<Button>Entrar</Button>)

    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled()
  })

  it('uses button as the default type', () => {
    render(<Button>Entrar</Button>)

    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute('type', 'button')
  })

  it('handles click interactions', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick}>Entrar</Button>)

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('prevents interactions when disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button disabled onClick={onClick}>
        Entrar
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Entrar' })

    expect(button).toBeDisabled()

    await user.click(button)

    expect(onClick).not.toHaveBeenCalled()
  })

  it('displays loading feedback and prevents interactions while loading', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button isLoading onClick={onClick}>
        Entrar
      </Button>,
    )

    const button = screen.getByRole('button', {
      name: /^Entrar\s*\(Carregando…\)$/,
    })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    await user.click(button)

    expect(onClick).not.toHaveBeenCalled()
  })

  it('does not submit a form by default', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <Button>Cancelar</Button>
      </form>,
    )

    await user.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('supports explicit form submission', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <Button type="submit">Entrar</Button>
      </form>,
    )

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('supports keyboard activation', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick}>Entrar</Button>)

    await user.tab()

    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveFocus()

    await user.keyboard('{Enter}')
    await user.keyboard(' ')

    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('supports additional native button properties', () => {
    render(
      <Button
        variant="secondary"
        id="cancel-button"
        name="action"
        value="cancel"
        className="custom-button"
      >
        Cancelar
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Cancelar' })

    expect(button).toHaveAttribute('id', 'cancel-button')
    expect(button).toHaveAttribute('name', 'action')
    expect(button).toHaveAttribute('value', 'cancel')
    expect(button).toHaveClass('custom-button')
  })
})
