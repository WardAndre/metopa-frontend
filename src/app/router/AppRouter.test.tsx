import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppRouter from './AppRouter'

function renderRouter(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRouter />
    </MemoryRouter>,
  )
}

describe('AppRouter', () => {
  it('renders the home route within the main layout', () => {
    renderRouter('/')

    expect(screen.getByRole('banner')).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

    expect(
      within(screen.getByRole('main')).getByRole('heading', {
        name: 'Metopa',
      }),
    ).toBeInTheDocument()
  })

  it('renders the public reader route without the main navigation', () => {
    renderRouter('/works/example-work/read/example-installment')

    expect(
      within(screen.getByRole('main')).getByRole('heading', {
        name: 'Leitor',
      }),
    ).toBeInTheDocument()

    expect(screen.queryByRole('banner')).not.toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Navegação principal' }),
    ).not.toBeInTheDocument()
  })

  it('renders the studio route within the management layout', () => {
    renderRouter('/studio')

    expect(screen.getByRole('banner')).toBeInTheDocument()

    expect(
      screen.getByRole('navigation', { name: 'Navegação de gerenciamento' }),
    ).toBeInTheDocument()

    expect(
      within(screen.getByRole('main')).getByRole('heading', {
        name: 'Creator Studio',
      }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Navegação principal' }),
    ).not.toBeInTheDocument()
  })
})
