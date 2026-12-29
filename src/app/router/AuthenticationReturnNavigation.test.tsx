import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AuthContext, type AuthState } from '../../features/auth/authContext'
import type { UserRole } from '../../features/auth/api/authApi'
import { registerUser } from '../../features/auth/api/registrationApi'
import AuthControls from '../../features/auth/components/AuthControls'
import LoginPage from '../../features/auth/pages/LoginPage'
import RegistrationPage from '../../features/auth/pages/RegistrationPage'
import RequireAuthentication from './RequireAuthentication'
import RequireRole from './RequireRole'

vi.mock('../../features/auth/api/registrationApi', () => ({
  registerUser: vi.fn(),
}))

type TestEntry =
  | string
  | {
      pathname: string
      state?: unknown
    }

function LocationProbe() {
  const { pathname, search, hash } = useLocation()

  return <output data-testid="location">{`${pathname}${search}${hash}`}</output>
}

function TestRouter({
  initialEntry,
  rolesOnLogin = ['USER'],
}: {
  initialEntry: TestEntry
  rolesOnLogin?: UserRole[]
}) {
  const [state, setState] = useState<AuthState>({
    status: 'unauthenticated',
  })

  return (
    <AuthContext.Provider
      value={{
        state,
        operation: 'idle',
        login: () => {
          setState({
            status: 'authenticated',
            user: {
              username: 'reader',
              roles: rolesOnLogin,
            },
          })

          return Promise.resolve()
        },
        logout: () => {
          setState({ status: 'unauthenticated' })

          return Promise.resolve()
        },
        refreshSession: () => Promise.resolve(),
      }}
    >
      <MemoryRouter initialEntries={[initialEntry]}>
        <AuthControls showRegistration />
        <LocationProbe />

        <Routes>
          <Route path="/" element={<h1>Metopa</h1>} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegistrationPage />} />

          <Route element={<RequireAuthentication />}>
            <Route path="/library" element={<h1>Minha biblioteca</h1>} />

            <Route path="/studio/works/:workId/edit" element={<h1>Editar obra</h1>} />

            <Route element={<RequireRole role="ADMIN" />}>
              <Route
                path="/admin/moderation"
                element={
                  <main id="main-content" tabIndex={-1}>
                    <h1>Moderação</h1>
                  </main>
                }
              />
            </Route>
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  )
}

async function submitLogin() {
  const user = userEvent.setup()

  await user.type(screen.getByLabelText(/Nome de usuário/), 'reader')
  await user.type(screen.getByLabelText(/^Senha/), 'StrongPassword123!')
  await user.click(screen.getByRole('button', { name: 'Entrar' }))
}

async function submitRegistration() {
  vi.mocked(registerUser).mockResolvedValue({
    id: '7cf3eb23-40c9-49cb-92e7-93c8e509e6bd',
  })

  const user = userEvent.setup()

  await user.type(screen.getByLabelText(/Nome de usuário/), 'reader')
  await user.type(screen.getByLabelText(/E-mail/), 'reader@example.com')
  await user.type(screen.getByLabelText(/Nome de exibição/), 'Metopa Reader')
  await user.type(screen.getByLabelText(/^Senha/), 'StrongPassword123!')
  await user.type(screen.getByLabelText(/Confirme a senha/), 'StrongPassword123!')

  await user.click(screen.getByRole('button', { name: 'Criar conta' }))
}

describe('Authentication return navigation', () => {
  afterEach(() => {
    vi.mocked(registerUser).mockReset()
  })

  it.each([
    ['/library', 'Minha biblioteca'],
    ['/library?page=2#favorites', 'Minha biblioteca'],
    ['/studio/works/work-123/edit?tab=metadata#description', 'Editar obra'],
  ])('returns to the original protected destination %s', async (destination, heading) => {
    render(<TestRouter initialEntry={destination} />)

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.getByTestId('location')).toHaveTextContent(/^\/login$/)

    await submitLogin()

    expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe(destination)
  })

  it('navigates to the home page after direct login', async () => {
    render(<TestRouter initialEntry="/login" />)

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe('/')
  })

  it.each([
    'https://example.com',
    '//example.com',
    '/login',
    '/register',
    '/api/auth/me',
    '/unknown',
  ])('falls back to the home page for an invalid destination: %s', async (returnTo) => {
    render(
      <TestRouter
        initialEntry={{
          pathname: '/login',
          state: { returnTo },
        }}
      />,
    )

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe('/')
  })

  it('preserves registration confirmation alongside a valid return destination', async () => {
    render(
      <TestRouter
        initialEntry={{
          pathname: '/login',
          state: {
            registrationSucceeded: true,
            returnTo: '/library',
          },
        }}
      />,
    )

    expect(screen.getByText('Conta criada com sucesso. Entre para continuar.')).toBeInTheDocument()

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Minha biblioteca' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe('/library')
  })

  it('preserves the destination when switching between authentication forms', async () => {
    const user = userEvent.setup()
    const destination = '/library?page=2#favorites'

    render(<TestRouter initialEntry={destination} />)

    await user.click(await screen.findByRole('link', { name: 'Criar uma conta' }))

    expect(await screen.findByRole('heading', { name: 'Criar conta' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Já tenho uma conta' }))

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Minha biblioteca' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe(destination)
  })

  it('preserves the destination when using the authentication navigation controls', async () => {
    const user = userEvent.setup()
    const destination = '/library?page=2#favorites'

    render(<TestRouter initialEntry={destination} />)

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Cadastrar' }))

    expect(await screen.findByRole('heading', { name: 'Criar conta' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Entrar' }))

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Minha biblioteca' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe(destination)
  })

  it('returns to the original protected destination after registration and login', async () => {
    const user = userEvent.setup()
    const destination = '/library?page=2#favorites'

    render(<TestRouter initialEntry={destination} />)

    await user.click(await screen.findByRole('link', { name: 'Criar uma conta' }))

    expect(await screen.findByRole('heading', { name: 'Criar conta' })).toBeInTheDocument()

    await submitRegistration()

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.getByText('Conta criada com sucesso. Entre para continuar.')).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe('/login')

    expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument()

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Minha biblioteca' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe(destination)
  })

  it('returns to the home page after direct registration and login', async () => {
    render(<TestRouter initialEntry="/register" />)

    await submitRegistration()

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.getByText('Conta criada com sucesso. Entre para continuar.')).toBeInTheDocument()

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe('/')
  })

  it('rejects an unsafe return destination during registration navigation', async () => {
    render(
      <TestRouter
        initialEntry={{
          pathname: '/register',
          state: {
            returnTo: 'https://example.com',
          },
        }}
      />,
    )

    await submitRegistration()

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    await submitLogin()

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.getByTestId('location').textContent).toBe('/')
  })

  describe('administrative return navigation', () => {
    const destination = '/admin/moderation?status=pending#queue'

    it('returns to the administrative destination after an administrator logs in', async () => {
      render(<TestRouter initialEntry={destination} rolesOnLogin={['USER', 'ADMIN']} />)

      expect(await screen.findByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

      expect(screen.getByTestId('location').textContent).toBe('/login')

      await submitLogin()

      expect(
        await screen.findByRole('heading', {
          name: 'Moderação',
          level: 1,
        }),
      ).toBeInTheDocument()

      expect(screen.getByTestId('location').textContent).toBe(destination)

      expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()

      expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()
    })

    const unauthorizedRoles: {
      description: string
      roles: UserRole[]
    }[] = [
      {
        description: 'the regular user role',
        roles: ['USER'],
      },
      {
        description: 'no effective roles',
        roles: [],
      },
    ]

    it.each(unauthorizedRoles)(
      'denies administrative access after login with $description without terminating the session',
      async ({ roles }) => {
        const user = userEvent.setup()

        render(<TestRouter initialEntry={destination} rolesOnLogin={roles} />)

        expect(await screen.findByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

        expect(screen.getByTestId('location').textContent).toBe('/login')

        await submitLogin()

        expect(
          await screen.findByRole('heading', {
            name: 'Acesso negado',
            level: 1,
          }),
        ).toBeInTheDocument()

        expect(screen.queryByRole('heading', { name: 'Moderação' })).not.toBeInTheDocument()

        expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()

        expect(screen.getByTestId('location').textContent).toBe(destination)
        expect(screen.getByRole('main')).toHaveFocus()

        await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

        expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

        expect(screen.getByTestId('location').textContent).toBe('/')

        expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()
      },
    )
  })
})
