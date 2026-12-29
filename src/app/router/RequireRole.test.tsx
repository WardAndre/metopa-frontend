import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AuthContext, type AuthOperation, type AuthState } from '../../features/auth/authContext'
import type { UserRole } from '../../features/auth/api/authApi'
import RequireRole from './RequireRole'

type TestRouterProps = {
  state: AuthState
  role?: UserRole
  operation?: AuthOperation
}

function authenticated(roles: UserRole[], username = 'reader'): AuthState {
  return {
    status: 'authenticated',
    user: {
      username,
      roles,
    },
  }
}

function TestRouter({ state, role = 'ADMIN', operation = 'idle' }: TestRouterProps) {
  return (
    <AuthContext.Provider
      value={{
        state,
        operation,
        login: () => Promise.resolve(),
        logout: () => Promise.resolve(),
        refreshSession: () => Promise.resolve(),
      }}
    >
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/" element={<h1>Metopa</h1>} />

          <Route element={<RequireRole role={role} />}>
            <Route
              path="/protected"
              element={
                <main id="main-content" tabIndex={-1}>
                  <h1>Conteúdo protegido</h1>
                </main>
              }
            />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

describe('RequireRole', () => {
  it('renders protected content when the required role is present', () => {
    render(<TestRouter state={authenticated(['USER', 'ADMIN'])} />)

    expect(screen.getByRole('heading', { name: 'Conteúdo protegido' })).toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()
  })

  it('accepts the required role without inferring additional roles', () => {
    render(<TestRouter state={authenticated(['ADMIN'])} />)

    expect(screen.getByRole('heading', { name: 'Conteúdo protegido' })).toBeInTheDocument()
  })

  it('denies access to an authenticated user without the required role', () => {
    render(<TestRouter state={authenticated(['USER'], 'admin')} />)

    expect(screen.getByRole('heading', { name: 'Acesso negado', level: 1 })).toBeInTheDocument()

    expect(
      screen.getByText('Você não possui as permissões necessárias para acessar esta página.'),
    ).toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Conteúdo protegido' })).not.toBeInTheDocument()

    expect(document.title).toBe('Acesso negado | Metopa')
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('denies access when the authenticated user has no effective roles', () => {
    render(<TestRouter state={authenticated([])} />)

    expect(screen.getByRole('heading', { name: 'Acesso negado' })).toBeInTheDocument()

    expect(screen.queryByRole('heading', { name: 'Conteúdo protegido' })).not.toBeInTheDocument()
  })

  it('supports requiring the regular user role', () => {
    render(<TestRouter state={authenticated(['USER'])} role="USER" />)

    expect(screen.getByRole('heading', { name: 'Conteúdo protegido' })).toBeInTheDocument()
  })

  it('does not infer the regular user role from the administrator role', () => {
    render(<TestRouter state={authenticated(['ADMIN'])} role="USER" />)

    expect(screen.getByRole('heading', { name: 'Acesso negado' })).toBeInTheDocument()
  })

  const unconfirmedStates: AuthState[] = [
    { status: 'checking' },
    { status: 'unauthenticated' },
    { status: 'error', error: new Error('Session verification failed') },
  ]

  it.each(unconfirmedStates)(
    'does not render authorization content for the $status authentication state',
    (state) => {
      render(<TestRouter state={state} />)

      expect(screen.queryByRole('heading', { name: 'Conteúdo protegido' })).not.toBeInTheDocument()

      expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()
    },
  )

  it('preserves authorized content during session revalidation', () => {
    render(<TestRouter state={authenticated(['USER', 'ADMIN'])} operation="refreshing" />)

    expect(screen.getByRole('heading', { name: 'Conteúdo protegido' })).toBeInTheDocument()
  })

  it('removes protected content when the required role is no longer present', () => {
    const { rerender } = render(<TestRouter state={authenticated(['USER', 'ADMIN'])} />)

    rerender(<TestRouter state={authenticated(['USER'])} />)

    expect(screen.queryByRole('heading', { name: 'Conteúdo protegido' })).not.toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Acesso negado' })).toBeInTheDocument()

    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('renders and focuses protected content when the required role becomes available', () => {
    const { rerender } = render(<TestRouter state={authenticated(['USER'])} />)

    rerender(<TestRouter state={authenticated(['USER', 'ADMIN'])} />)

    expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Conteúdo protegido' })).toBeInTheDocument()

    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('allows returning to public content after access is denied', async () => {
    const user = userEvent.setup()

    render(<TestRouter state={authenticated(['USER'])} />)

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()
  })
})
