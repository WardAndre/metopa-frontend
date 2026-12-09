import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ErrorState from './ErrorState'

describe('ErrorState', () => {
  it('renders the default title and an accessible error message', () => {
    render(<ErrorState message="O serviço está indisponível." />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Não foi possível concluir a operação',
      }),
    ).toBeInTheDocument()

    expect(screen.getByRole('alert')).toHaveTextContent('O serviço está indisponível.')

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('supports a custom error title', () => {
    render(
      <ErrorState
        title="Não foi possível carregar as obras"
        message="Tente novamente mais tarde."
      />,
    )

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Não foi possível carregar as obras',
      }),
    ).toBeInTheDocument()
  })

  it('renders an optional recovery action and handles interactions', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()

    render(
      <ErrorState
        message="Ocorreu um erro durante o carregamento."
        action={{
          label: 'Tentar novamente',
          onClick: onRetry,
        }}
      />,
    )

    const button = screen.getByRole('button', {
      name: 'Tentar novamente',
    })

    expect(button).toBeEnabled()

    await user.click(button)

    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('updates the error message while preserving the alert region', () => {
    const { rerender } = render(<ErrorState message="Não foi possível estabelecer uma conexão." />)

    const alert = screen.getByRole('alert')

    expect(alert).toHaveTextContent('Não foi possível estabelecer uma conexão.')

    rerender(<ErrorState message="O serviço está temporariamente indisponível." />)

    expect(screen.getByRole('alert')).toBe(alert)
    expect(alert).toHaveTextContent('O serviço está temporariamente indisponível.')
    expect(alert).not.toHaveTextContent('Não foi possível estabelecer uma conexão.')
  })

  it('does not submit a surrounding form when activating the recovery action', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const onRetry = vi.fn()

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <ErrorState
          message="Não foi possível concluir a operação."
          action={{
            label: 'Tentar novamente',
            onClick: onRetry,
          }}
        />
      </form>,
    )

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
