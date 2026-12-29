import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AuthProvider from '../../../app/providers/AuthProvider'
import { HttpError, HttpTransportError } from '../../../shared/api/httpError'
import { getCurrentUser, login, type CurrentUser } from '../api/authApi'
import LoginPage from './LoginPage'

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

function renderLoginPage() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<h1>Metopa</h1>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('LoginPage', () => {
  const getCurrentUserMock = vi.mocked(getCurrentUser)
  const loginMock = vi.mocked(login)

  const authenticatedUser: CurrentUser = {
    username: 'reader',
    roles: ['USER'],
  }

  const credentials = {
    username: 'reader',
    password: 'example-password',
  }

  beforeEach(() => {
    getCurrentUserMock.mockReset()
    loginMock.mockReset()
  })

  async function renderUnauthenticatedPage() {
    const user = userEvent.setup()

    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    renderLoginPage()

    await screen.findByRole('button', {
      name: 'Entrar',
    })

    return user
  }

  async function fillCredentials(user: ReturnType<typeof userEvent.setup>) {
    await user.type(
      screen.getByRole('textbox', {
        name: 'Nome de usuário',
      }),
      credentials.username,
    )

    await user.type(screen.getByLabelText(/^Senha/), credentials.password)
  }

  it('displays the session verification state before showing the form', () => {
    const pending = createDeferred<typeof authenticatedUser>()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    renderLoginPage()

    expect(screen.getByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Verificando sessão…')
    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(document.title).toBe('Entrar | Metopa')
  })

  it('renders an accessible login form for unauthenticated users', async () => {
    await renderUnauthenticatedPage()

    const username = screen.getByRole('textbox', {
      name: 'Nome de usuário',
    })

    const password = screen.getByLabelText(/^Senha/)

    expect(screen.getByRole('form', { name: 'Entrar' })).toBeInTheDocument()
    expect(username).toBeRequired()
    expect(username).toHaveAttribute('autocomplete', 'username')
    expect(password).toBeRequired()
    expect(password).toHaveAttribute('type', 'password')
    expect(password).toHaveAttribute('autocomplete', 'current-password')
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled()

    expect(loginMock).not.toHaveBeenCalled()
  })

  it('validates empty credentials and focuses the first invalid field', async () => {
    const user = await renderUnauthenticatedPage()

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    const username = screen.getByRole('textbox', {
      name: 'Nome de usuário',
    })

    const password = screen.getByLabelText(/^Senha/)

    expect(screen.getByText('Erro: Informe o nome de usuário.')).toBeInTheDocument()
    expect(screen.getByText('Erro: Informe a senha.')).toBeInTheDocument()

    expect(username).toHaveAttribute('aria-invalid', 'true')
    expect(password).toHaveAttribute('aria-invalid', 'true')
    expect(username).toHaveFocus()

    expect(loginMock).not.toHaveBeenCalled()
  })

  it('focuses the password field when only the password is missing', async () => {
    const user = await renderUnauthenticatedPage()

    await user.type(
      screen.getByRole('textbox', {
        name: 'Nome de usuário',
      }),
      credentials.username,
    )

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(screen.getByText('Erro: Informe a senha.')).toBeInTheDocument()
    expect(screen.getByLabelText(/^Senha/)).toHaveFocus()

    expect(loginMock).not.toHaveBeenCalled()
  })

  it('disables the form during login and navigates after identity confirmation', async () => {
    const user = await renderUnauthenticatedPage()
    const pending = createDeferred<void>()

    loginMock.mockReturnValueOnce(pending.promise)
    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)

    await fillCredentials(user)

    const button = screen.getByRole('button', {
      name: 'Entrar',
    })

    await user.click(button)

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('textbox', { name: 'Nome de usuário' })).toBeDisabled()
    expect(screen.getByLabelText(/^Senha/)).toBeDisabled()

    expect(loginMock).toHaveBeenCalledTimes(1)
    expect(loginMock).toHaveBeenCalledWith(credentials, expect.any(AbortSignal))

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

    await act(async () => {
      pending.resolve(undefined)
    })

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()
  })

  it.each([
    {
      status: 401,
      message: 'Não foi possível confirmar a autenticação. Verifique seus dados e tente novamente.',
    },
    {
      status: 403,
      message: 'A solicitação de autenticação foi recusada. Tente novamente.',
    },
  ])('displays an appropriate error after login HTTP $status', async ({ status, message }) => {
    const user = await renderUnauthenticatedPage()

    loginMock.mockRejectedValueOnce(new HttpError(status))

    await fillCredentials(user)

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(message)
    expect(screen.getByRole('textbox', { name: 'Nome de usuário' })).toHaveValue(
      credentials.username,
    )
    expect(screen.getByLabelText(/^Senha/)).toHaveValue('')
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled()

    expect(loginMock).toHaveBeenCalledTimes(1)
    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
  })

  it('does not navigate when identity confirmation fails with HTTP 401', async () => {
    const user = await renderUnauthenticatedPage()

    loginMock.mockResolvedValueOnce(undefined)
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    await fillCredentials(user)

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível confirmar a autenticação.',
    )

    expect(screen.queryByRole('heading', { name: 'Metopa' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
  })

  it('does not expose the login form when session initialization fails', async () => {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(500))

    renderLoginPage()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Verifique a conexão e tente novamente.',
    )

    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeEnabled()

    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(loginMock).not.toHaveBeenCalled()
  })

  it('displays an indeterminate session state after a login transport failure', async () => {
    const user = await renderUnauthenticatedPage()

    loginMock.mockRejectedValueOnce(new HttpTransportError(new TypeError('Failed to fetch')))

    await fillCredentials(user)

    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(
      await screen.findByRole('heading', {
        name: 'Não foi possível verificar a sessão',
      }),
    ).toBeInTheDocument()

    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()

    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(await screen.findByRole('form', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.getByRole('textbox', { name: 'Nome de usuário' })).toHaveValue(
      credentials.username,
    )

    expect(screen.getByLabelText(/^Senha/)).toHaveValue('')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('redirects already authenticated users to the home page', async () => {
    getCurrentUserMock.mockResolvedValueOnce(authenticatedUser)

    renderLoginPage()

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(loginMock).not.toHaveBeenCalled()
  })

  it('disables session recovery while pending and redirects when authentication is confirmed', async () => {
    const user = userEvent.setup()
    const pending = createDeferred<typeof authenticatedUser>()

    getCurrentUserMock
      .mockRejectedValueOnce(new HttpError(500))
      .mockReturnValueOnce(pending.promise)

    renderLoginPage()

    const retryButton = await screen.findByRole('button', {
      name: 'Tentar novamente',
    })

    await user.click(retryButton)

    expect(retryButton).toBeDisabled()
    expect(retryButton).toHaveAttribute('aria-busy', 'true')

    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()

    await user.click(retryButton)

    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

    await act(async () => {
      pending.resolve(authenticatedUser)
    })

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()
    expect(loginMock).not.toHaveBeenCalled()
  })

  it('allows another recovery attempt after session revalidation fails', async () => {
    const user = userEvent.setup()

    getCurrentUserMock
      .mockRejectedValueOnce(new HttpError(500))
      .mockRejectedValueOnce(new HttpError(403))
      .mockRejectedValueOnce(new HttpError(401))

    renderLoginPage()

    await user.click(
      await screen.findByRole('button', {
        name: 'Tentar novamente',
      }),
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeEnabled()

    expect(screen.queryByRole('form', { name: 'Entrar' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(await screen.findByRole('form', { name: 'Entrar' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(3)
    expect(loginMock).not.toHaveBeenCalled()
  })
})
