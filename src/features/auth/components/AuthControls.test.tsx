import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AuthProvider from '../../../app/providers/AuthProvider'
import { HttpError, HttpTransportError } from '../../../shared/api/httpError'
import { getCurrentUser, logout, type CurrentUser } from '../api/authApi'
import AuthControls from './AuthControls'

vi.mock('../api/authApi', () => ({
  getCurrentUser: vi.fn(),
  login: vi.fn(),
  logout: vi.fn(),
}))

function createDeferred<T>() {
  let resolve!: (value: T) => void

  const promise = new Promise<T>((resolvePromise) => {
    resolve = resolvePromise
  })

  return {
    promise,
    resolve,
  }
}

function LocationProbe() {
  const { pathname } = useLocation()

  return <output aria-label="Current path">{pathname}</output>
}

function renderControls(showRegistration = false, initialPath = '/') {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <AuthControls showRegistration={showRegistration} />
        <LocationProbe />
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('AuthControls', () => {
  const getCurrentUserMock = vi.mocked(getCurrentUser)
  const logoutMock = vi.mocked(logout)

  const authenticatedUser: CurrentUser = {
    username: 'reader',
    roles: ['USER'],
  }

  beforeEach(() => {
    getCurrentUserMock.mockReset()
    logoutMock.mockReset()
  })

  it('displays the session verification state', () => {
    const pending = createDeferred<typeof authenticatedUser>()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    renderControls()

    expect(screen.getByText('Verificando sessão…')).toHaveAttribute('role', 'status')

    expect(screen.queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument()
  })

  it('displays the login link for unauthenticated users', async () => {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    renderControls()

    expect(await screen.findByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/login')

    expect(screen.queryByRole('link', { name: 'Cadastrar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument()
  })

  it('displays the registration link when registration is enabled', async () => {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    renderControls(true, '/login')

    expect(await screen.findByRole('link', { name: 'Entrar' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    expect(screen.getByRole('link', { name: 'Cadastrar' })).toHaveAttribute('href', '/register')
  })

  it('displays the authenticated identity and logout action', async () => {
    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)

    renderControls(true)

    expect(await screen.findByText('reader')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sair' })).toBeEnabled()

    expect(screen.queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Cadastrar' })).not.toBeInTheDocument()
  })

  it('disables logout while the operation is pending and preserves the current route', async () => {
    const user = userEvent.setup()
    const pending = createDeferred<void>()

    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)
    logoutMock.mockReturnValueOnce(pending.promise)

    renderControls(true, '/studio')

    const logoutButton = await screen.findByRole('button', {
      name: 'Sair',
    })

    await user.click(logoutButton)

    expect(logoutButton).toBeDisabled()
    expect(logoutButton).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText('reader')).toBeInTheDocument()

    expect(logoutMock).toHaveBeenCalledTimes(1)

    await act(async () => {
      pending.resolve(undefined)
    })

    expect(await screen.findByRole('link', { name: 'Entrar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cadastrar' })).toBeInTheDocument()
    expect(screen.queryByText('reader')).not.toBeInTheDocument()

    expect(screen.getByLabelText('Current path')).toHaveTextContent('/studio')
  })

  it('preserves the authenticated identity and allows retry after forbidden logout', async () => {
    const user = userEvent.setup()

    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)

    logoutMock.mockRejectedValueOnce(new HttpError(403)).mockResolvedValueOnce(undefined)

    renderControls()

    await user.click(await screen.findByRole('button', { name: 'Sair' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível sair. Tente novamente.',
    )

    expect(screen.getByText('reader')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sair' })).toBeEnabled()

    await user.click(screen.getByRole('button', { name: 'Sair' }))

    expect(await screen.findByRole('link', { name: 'Entrar' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    expect(logoutMock).toHaveBeenCalledTimes(2)
  })

  it('displays an unavailable session when initialization fails', async () => {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(500))

    renderControls()

    const message = await screen.findByText('Não foi possível verificar a sessão.')

    expect(message).toHaveAttribute('role', 'status')
    expect(screen.queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeEnabled()
  })

  it('displays an indeterminate session after a logout transport failure', async () => {
    const user = userEvent.setup()

    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)

    logoutMock.mockRejectedValueOnce(new HttpTransportError(new TypeError('Failed to fetch')))

    renderControls()

    await user.click(await screen.findByRole('button', { name: 'Sair' }))

    expect(await screen.findByText('Não foi possível verificar a sessão.')).toBeInTheDocument()

    expect(screen.queryByText('reader')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()
    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(await screen.findByText('reader')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sair' })).toBeEnabled()
    expect(logoutMock).toHaveBeenCalledTimes(1)
  })

  it('disables recovery while pending and restores the authenticated identity', async () => {
    const user = userEvent.setup()
    const pending = createDeferred<typeof authenticatedUser>()

    getCurrentUserMock
      .mockRejectedValueOnce(new HttpError(500))
      .mockReturnValueOnce(pending.promise)

    renderControls(true)

    const retryButton = await screen.findByRole('button', {
      name: 'Tentar novamente',
    })

    await user.click(retryButton)

    expect(retryButton).toBeDisabled()
    expect(retryButton).toHaveAttribute('aria-busy', 'true')

    await user.click(retryButton)

    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

    await act(async () => {
      pending.resolve(authenticatedUser)
    })

    expect(await screen.findByText('reader')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sair' })).toBeEnabled()

    expect(screen.queryByRole('button', { name: 'Tentar novamente' })).not.toBeInTheDocument()
  })

  it('allows another recovery attempt after a previous revalidation failure', async () => {
    const user = userEvent.setup()

    getCurrentUserMock
      .mockRejectedValueOnce(new HttpError(500))
      .mockRejectedValueOnce(new HttpError(403))
      .mockRejectedValueOnce(new HttpError(401))

    renderControls(true)

    await user.click(
      await screen.findByRole('button', {
        name: 'Tentar novamente',
      }),
    )

    expect(screen.getByText('Não foi possível verificar a sessão.')).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeEnabled()

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(await screen.findByRole('link', { name: 'Entrar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cadastrar' })).toBeInTheDocument()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(3)
  })

  it.each(['/login', '/register'])(
    'leaves session recovery to the authentication page when %s is active',
    async (path) => {
      getCurrentUserMock.mockRejectedValueOnce(new HttpError(500))

      renderControls(true, path)

      await waitFor(() => {
        expect(screen.queryByRole('group', { name: 'Autenticação' })).not.toBeInTheDocument()
      })

      expect(screen.queryByRole('button', { name: 'Tentar novamente' })).not.toBeInTheDocument()

      expect(screen.getByLabelText('Current path')).toHaveTextContent(path)
    },
  )

  it('marks the registration link as active on the registration route', async () => {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    renderControls(true, '/register')

    const registrationLink = await screen.findByRole('link', {
      name: 'Cadastrar',
    })

    expect(registrationLink).toHaveAttribute('href', '/register')
    expect(registrationLink).toHaveAttribute('aria-current', 'page')

    expect(screen.getByRole('link', { name: 'Entrar' })).not.toHaveAttribute('aria-current')
  })
})
