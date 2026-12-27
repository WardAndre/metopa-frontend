import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { AuthContext, type AuthContextValue, type AuthState } from '../../features/auth/authContext'
import RequireAuthentication from './RequireAuthentication'

function createAuthValue(
  state: AuthState,
  overrides: Partial<AuthContextValue> = {},
): AuthContextValue {
  return {
    state,
    operation: 'idle',
    login: vi.fn().mockResolvedValue(undefined),
    logout: vi.fn().mockResolvedValue(undefined),
    refreshSession: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
}

function GuardHarness({ value }: { value: AuthContextValue }) {
  return (
    <AuthContext.Provider value={value}>
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/" element={<h1>Public page</h1>} />

          <Route path="/login" element={<h1>Entrar</h1>} />

          <Route element={<RequireAuthentication />}>
            <Route
              path="/protected"
              element={
                <main id="main-content" tabIndex={-1}>
                  <h1>Protected content</h1>
                </main>
              }
            />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

describe('RequireAuthentication', () => {
  const authenticatedState: AuthState = {
    status: 'authenticated',
    user: {
      username: 'reader',
      roles: ['USER'],
    },
  }

  const errorState: AuthState = {
    status: 'error',
    error: new Error('Session verification failed'),
  }

  it('renders protected content when authentication is confirmed', () => {
    render(<GuardHarness value={createAuthValue(authenticatedState)} />)

    expect(screen.getByRole('heading', { name: 'Protected content' })).toBeInTheDocument()

    expect(screen.getByRole('main')).not.toHaveFocus()
  })

  it('allows an authenticated session without inferring roles', () => {
    render(
      <GuardHarness
        value={createAuthValue({
          status: 'authenticated',
          user: {
            username: 'reader',
            roles: [],
          },
        })}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Protected content' })).toBeInTheDocument()
  })

  it('preserves protected content during authenticated session revalidation', () => {
    render(
      <GuardHarness
        value={createAuthValue(authenticatedState, {
          operation: 'refreshing',
        })}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Protected content' })).toBeInTheDocument()
  })

  it('displays a loading state while identity is being verified', () => {
    render(<GuardHarness value={createAuthValue({ status: 'checking' })} />)

    expect(screen.getByRole('status')).toHaveTextContent('Verificando sessão…')

    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')

    expect(screen.queryByRole('heading', { name: 'Protected content' })).not.toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Entrar' })).not.toBeInTheDocument()

    expect(document.title).toBe('Verificando sessão | Metopa')
  })

  it('redirects an unauthenticated session to login', async () => {
    render(<GuardHarness value={createAuthValue({ status: 'unauthenticated' })} />)

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Protected content' })).not.toBeInTheDocument()
  })

  it('displays recovery feedback without assuming an unauthenticated session', () => {
    render(<GuardHarness value={createAuthValue(errorState)} />)

    expect(
      screen.getByRole('heading', {
        name: 'Não foi possível verificar a sessão',
      }),
    ).toBeInTheDocument()

    expect(screen.getByRole('alert')).toHaveTextContent('Verifique a conexão e tente novamente.')

    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeEnabled()

    expect(screen.queryByRole('heading', { name: 'Protected content' })).not.toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Entrar' })).not.toBeInTheDocument()

    expect(document.title).toBe('Não foi possível verificar a sessão | Metopa')
  })

  it('requests explicit session recovery', async () => {
    const user = userEvent.setup()

    const refreshSession = vi.fn().mockResolvedValue(undefined)

    render(
      <GuardHarness
        value={createAuthValue(errorState, {
          refreshSession,
        })}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(refreshSession).toHaveBeenCalledExactlyOnceWith()
  })

  it('disables session recovery while revalidation is pending', () => {
    render(
      <GuardHarness
        value={createAuthValue(errorState, {
          operation: 'refreshing',
        })}
      />,
    )

    expect(screen.getByRole('button', { name: /Tentar novamente/ })).toBeDisabled()
  })

  it('preserves recovery feedback when explicit revalidation fails', async () => {
    const user = userEvent.setup()

    const refreshSession = vi.fn().mockRejectedValue(new Error('Session recovery failed'))

    render(
      <GuardHarness
        value={createAuthValue(errorState, {
          refreshSession,
        })}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(refreshSession).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it.each<AuthState>([{ status: 'checking' }, errorState])(
    'renders and focuses protected content when authentication is confirmed after $status',
    (initialState) => {
      const { rerender } = render(<GuardHarness value={createAuthValue(initialState)} />)

      rerender(<GuardHarness value={createAuthValue(authenticatedState)} />)

      expect(screen.getByRole('heading', { name: 'Protected content' })).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()
    },
  )

  it('redirects to login when an authenticated session becomes unauthenticated', async () => {
    const { rerender } = render(<GuardHarness value={createAuthValue(authenticatedState)} />)

    rerender(<GuardHarness value={createAuthValue({ status: 'unauthenticated' })} />)

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Protected content' })).not.toBeInTheDocument()
  })

  it('allows returning to public content while session identity is indeterminate', async () => {
    const user = userEvent.setup()

    render(<GuardHarness value={createAuthValue(errorState)} />)

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Public page' })).toBeInTheDocument()
  })
})
