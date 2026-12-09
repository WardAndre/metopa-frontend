import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import LoadingIndicator from './LoadingIndicator'

describe('LoadingIndicator', () => {
  it('renders an accessible status with the default message', () => {
    render(<LoadingIndicator />)

    const status = screen.getByRole('status')

    expect(status).toBeInTheDocument()
    expect(status).toHaveTextContent('Carregando…')
  })

  it('supports a custom loading message', () => {
    render(<LoadingIndicator message="Carregando obras…" />)

    const status = screen.getByRole('status')

    expect(status).toHaveTextContent('Carregando obras…')
    expect(status).not.toHaveTextContent('Carregando…')
  })

  it('updates the message while preserving the status region', () => {
    const { rerender } = render(<LoadingIndicator message="Verificando sessão…" />)

    const status = screen.getByRole('status')

    expect(status).toHaveTextContent('Verificando sessão…')

    rerender(<LoadingIndicator message="Carregando perfil…" />)

    expect(screen.getByRole('status')).toBe(status)
    expect(status).toHaveTextContent('Carregando perfil…')
    expect(status).not.toHaveTextContent('Verificando sessão…')
  })

  it('hides the decorative spinner from assistive technologies', () => {
    render(<LoadingIndicator />)

    const status = screen.getByRole('status')
    const spinner = status.querySelector('[aria-hidden="true"]')

    expect(spinner).toBeInTheDocument()
    expect(spinner).toBeEmptyDOMElement()
    expect(status).toHaveTextContent('Carregando…')
  })
})
