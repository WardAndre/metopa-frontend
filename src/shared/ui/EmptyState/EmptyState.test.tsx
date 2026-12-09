import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import EmptyState from './EmptyState'

describe('EmptyState', () => {
  it('renders the default title and an accessible status message', () => {
    render(<EmptyState message="Nenhuma obra está disponível." />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Nenhum conteúdo encontrado',
      }),
    ).toBeInTheDocument()

    expect(screen.getByRole('status')).toHaveTextContent('Nenhuma obra está disponível.')

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('supports a custom empty state title', () => {
    render(
      <EmptyState title="Sua biblioteca está vazia" message="Adicione obras à sua biblioteca." />,
    )

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Sua biblioteca está vazia',
      }),
    ).toBeInTheDocument()
  })

  it('renders an optional contextual action and handles interactions', async () => {
    const user = userEvent.setup()
    const onClearFilters = vi.fn()

    render(
      <EmptyState
        message="Nenhuma obra corresponde aos filtros selecionados."
        action={{
          label: 'Limpar filtros',
          onClick: onClearFilters,
        }}
      />,
    )

    const button = screen.getByRole('button', {
      name: 'Limpar filtros',
    })

    expect(button).toBeEnabled()

    await user.click(button)

    expect(onClearFilters).toHaveBeenCalledTimes(1)
  })

  it('updates the message while preserving the status region', () => {
    const { rerender } = render(<EmptyState message="Nenhuma obra está disponível." />)

    const status = screen.getByRole('status')

    expect(status).toHaveTextContent('Nenhuma obra está disponível.')

    rerender(<EmptyState message="Nenhuma obra corresponde à busca." />)

    expect(screen.getByRole('status')).toBe(status)
    expect(status).toHaveTextContent('Nenhuma obra corresponde à busca.')
    expect(status).not.toHaveTextContent('Nenhuma obra está disponível.')
  })

  it('does not submit a surrounding form when activating the contextual action', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    const onClearFilters = vi.fn()

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <EmptyState
          message="Nenhuma obra corresponde aos filtros selecionados."
          action={{
            label: 'Limpar filtros',
            onClick: onClearFilters,
          }}
        />
      </form>,
    )

    await user.click(screen.getByRole('button', { name: 'Limpar filtros' }))

    expect(onClearFilters).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
