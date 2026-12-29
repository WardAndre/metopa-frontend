import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AuthContext, type AuthContextValue } from '../authContext'
import { registerUser, type RegistrationResponse } from '../api/registrationApi'
import { HttpError, HttpResponseError, HttpTransportError } from '../../../shared/api/httpError'
import RegistrationPage from './RegistrationPage'

vi.mock('../api/registrationApi', () => ({
  registerUser: vi.fn(),
}))

const mockedRegisterUser = vi.mocked(registerUser)

const registrationResponse: RegistrationResponse = {
  id: '550e8400-e29b-41d4-a716-446655440000',
}

const validRegistration = {
  username: 'reader',
  email: 'reader@example.com',
  displayName: 'Metopa Reader',
  password: 'StrongPassword123!',
}

function LoginDestination() {
  const location = useLocation()

  return (
    <>
      <h1>Entrar</h1>
      <p>{JSON.stringify(location.state)}</p>
    </>
  )
}

function renderPage(overrides: Partial<AuthContextValue> = {}) {
  const auth: AuthContextValue = {
    state: { status: 'unauthenticated' },
    operation: 'idle',
    login: vi.fn<AuthContextValue['login']>().mockResolvedValue(undefined),
    logout: vi.fn<AuthContextValue['logout']>().mockResolvedValue(undefined),
    refreshSession: vi.fn<AuthContextValue['refreshSession']>().mockResolvedValue(undefined),
    ...overrides,
  }

  const result = render(
    <AuthContext.Provider value={auth}>
      <MemoryRouter initialEntries={['/register']}>
        <Routes>
          <Route path="/" element={<h1>Metopa</h1>} />
          <Route path="/login" element={<LoginDestination />} />
          <Route path="/register" element={<RegistrationPage />} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>,
  )

  return {
    ...result,
    auth,
  }
}

function getFields() {
  return {
    username: screen.getByLabelText(/^Nome de usuário/),
    email: screen.getByLabelText(/^E-mail/),
    displayName: screen.getByLabelText(/^Nome de exibição/),
    password: screen.getByLabelText(/^Senha/),
    confirmPassword: screen.getByLabelText(/^Confirme a senha/),
  }
}

function fillValidForm(password = validRegistration.password) {
  const fields = getFields()

  fireEvent.change(fields.username, {
    target: { value: validRegistration.username },
  })

  fireEvent.change(fields.email, {
    target: { value: validRegistration.email },
  })

  fireEvent.change(fields.displayName, {
    target: { value: validRegistration.displayName },
  })

  fireEvent.change(fields.password, {
    target: { value: password },
  })

  fireEvent.change(fields.confirmPassword, {
    target: { value: password },
  })

  return fields
}

function createPendingRegistration() {
  let resolve!: (value: RegistrationResponse) => void

  const promise = new Promise<RegistrationResponse>((resolvePromise) => {
    resolve = resolvePromise
  })

  return {
    promise,
    resolve,
  }
}

describe('RegistrationPage', () => {
  beforeEach(() => {
    mockedRegisterUser.mockReset()
    mockedRegisterUser.mockResolvedValue(registrationResponse)
  })

  it('renders an accessible registration form with all required fields', () => {
    renderPage()

    expect(screen.getByRole('heading', { name: 'Criar conta', level: 1 })).toBeInTheDocument()

    expect(screen.getByRole('form', { name: 'Criar conta' })).toBeInTheDocument()

    const fields = getFields()

    for (const field of Object.values(fields)) {
      expect(field).toBeRequired()
      expect(field).toBeEnabled()
    }

    expect(fields.username).toHaveAttribute('autocomplete', 'username')
    expect(fields.email).toHaveAttribute('type', 'email')
    expect(fields.email).toHaveAttribute('autocomplete', 'email')
    expect(fields.displayName).toHaveAttribute('autocomplete', 'nickname')
    expect(fields.password).toHaveAttribute('type', 'password')
    expect(fields.password).toHaveAttribute('autocomplete', 'new-password')
    expect(fields.confirmPassword).toHaveAttribute('type', 'password')
    expect(fields.confirmPassword).toHaveAttribute('autocomplete', 'new-password')

    expect(document.title).toBe('Criar conta | Metopa')
  })

  it('does not render the form while session initialization is pending', () => {
    renderPage({
      state: { status: 'checking' },
    })

    expect(screen.getByRole('status')).toHaveTextContent('Verificando sessão…')
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('redirects an authenticated user to the home page', async () => {
    renderPage({
      state: {
        status: 'authenticated',
        user: {
          username: 'reader',
          roles: ['USER'],
        },
      },
    })

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('allows session recovery when authentication state is indeterminate', async () => {
    const user = userEvent.setup()

    const { auth } = renderPage({
      state: {
        status: 'error',
        error: new Error('Session unavailable'),
      },
    })

    expect(screen.queryByRole('form')).not.toBeInTheDocument()

    expect(screen.getByText('Não foi possível verificar a sessão')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(auth.refreshSession).toHaveBeenCalledOnce()
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('disables session recovery while a refresh is in progress', () => {
    renderPage({
      state: {
        status: 'error',
        error: new Error('Session unavailable'),
      },
      operation: 'refreshing',
    })

    const button = screen.getByRole('button', { name: /Tentar novamente/ })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
  })

  it('preserves the recovery interface when session revalidation fails', async () => {
    const user = userEvent.setup()

    renderPage({
      state: {
        status: 'error',
        error: new Error('Session unavailable'),
      },
      refreshSession: vi
        .fn<AuthContextValue['refreshSession']>()
        .mockRejectedValue(new Error('Refresh failed')),
    })

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))

    expect(screen.getByText('Não foi possível verificar a sessão')).toBeInTheDocument()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('disables the form during another authentication operation', () => {
    renderPage({
      operation: 'refreshing',
    })

    for (const field of Object.values(getFields())) {
      expect(field).toBeDisabled()
    }

    expect(screen.getByRole('button', { name: 'Criar conta' })).toBeDisabled()

    fireEvent.submit(screen.getByRole('form', { name: 'Criar conta' }))

    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('displays required field errors and focuses the first invalid field', async () => {
    const user = userEvent.setup()

    renderPage()

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(screen.getByText('Erro: Informe o nome de usuário.')).toBeInTheDocument()
    expect(screen.getByText('Erro: Informe o e-mail.')).toBeInTheDocument()
    expect(screen.getByText('Erro: Informe o nome de exibição.')).toBeInTheDocument()
    expect(screen.getByText('Erro: Informe a senha.')).toBeInTheDocument()
    expect(screen.getByText('Erro: Confirme a senha.')).toBeInTheDocument()

    const fields = getFields()

    expect(fields.username).toHaveFocus()

    for (const field of Object.values(fields)) {
      expect(field).toHaveAttribute('aria-invalid', 'true')
    }

    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('clears a field error when the corresponding value changes', async () => {
    const user = userEvent.setup()

    renderPage()

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    const fields = getFields()

    await user.type(fields.username, 'reader')

    expect(fields.username).not.toHaveAttribute('aria-invalid', 'true')
    expect(fields.email).toHaveAttribute('aria-invalid', 'true')
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('rejects mismatched passwords and focuses the confirmation field', async () => {
    const user = userEvent.setup()

    renderPage()

    const fields = fillValidForm()

    fireEvent.change(fields.confirmPassword, {
      target: { value: 'DifferentPassword123!' },
    })

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(screen.getByText('Erro: As senhas não coincidem.')).toBeInTheDocument()

    expect(fields.confirmPassword).toHaveAttribute('aria-invalid', 'true')
    expect(fields.confirmPassword).toHaveFocus()
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('clears the confirmation error when the password changes', async () => {
    const user = userEvent.setup()

    renderPage()

    const fields = fillValidForm()

    fireEvent.change(fields.confirmPassword, {
      target: { value: 'DifferentPassword123!' },
    })

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(fields.confirmPassword).toHaveAttribute('aria-invalid', 'true')

    fireEvent.change(fields.password, {
      target: { value: 'DifferentPassword123!' },
    })

    expect(fields.confirmPassword).not.toHaveAttribute('aria-invalid', 'true')
    expect(mockedRegisterUser).not.toHaveBeenCalled()
  })

  it('submits valid registration data and navigates to login without authenticating', async () => {
    const user = userEvent.setup()

    const { auth } = renderPage()

    fillValidForm()

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(mockedRegisterUser).toHaveBeenCalledExactlyOnceWith(
      validRegistration,
      expect.any(AbortSignal),
    )

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(screen.getByText('{"registrationSucceeded":true}')).toBeInTheDocument()

    expect(auth.login).not.toHaveBeenCalled()
    expect(auth.refreshSession).not.toHaveBeenCalled()
  })

  it.each([
    { description: 'leading and trailing spaces', password: ' StrongPassword123! ' },
    { description: '128 ASCII characters', password: 'a'.repeat(128) },
    { description: '128 multibyte characters', password: 'é'.repeat(128) },
    { description: 'decomposed Unicode characters', password: 'e\u0301'.repeat(64) },
  ])('preserves passwords containing $description', async ({ password }) => {
    const user = userEvent.setup()

    renderPage()

    fillValidForm(password)

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(mockedRegisterUser).toHaveBeenCalledExactlyOnceWith(
      {
        ...validRegistration,
        password,
      },
      expect.any(AbortSignal),
    )

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()
  })

  it('disables the form and prevents duplicate submissions while registration is pending', async () => {
    const user = userEvent.setup()
    const pending = createPendingRegistration()

    mockedRegisterUser.mockReturnValueOnce(pending.promise)

    renderPage()

    const fields = fillValidForm()
    const button = screen.getByRole('button', { name: 'Criar conta' })
    const form = screen.getByRole('form', { name: 'Criar conta' })

    await user.click(button)

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    for (const field of Object.values(fields)) {
      expect(field).toBeDisabled()
    }

    expect(fields.password).toHaveValue('')
    expect(fields.confirmPassword).toHaveValue('')

    fireEvent.submit(form)

    expect(mockedRegisterUser).toHaveBeenCalledOnce()

    await act(async () => {
      pending.resolve(registrationResponse)

      await pending.promise
    })

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()
  })

  it.each([
    {
      status: 400,
      message: 'Os dados informados são inválidos. Verifique os campos e tente novamente.',
    },
    {
      status: 403,
      message: 'A solicitação de cadastro foi recusada. Tente novamente.',
    },
    {
      status: 409,
      message: 'O nome de usuário ou o e-mail informado já está em uso.',
    },
  ])(
    'displays an appropriate error after registration HTTP $status',
    async ({ status, message }) => {
      const user = userEvent.setup()

      mockedRegisterUser.mockRejectedValueOnce(new HttpError(status))

      renderPage()

      const fields = fillValidForm()

      await user.click(screen.getByRole('button', { name: 'Criar conta' }))

      expect(await screen.findByText(message)).toBeInTheDocument()

      expect(fields.username).toHaveValue(validRegistration.username)
      expect(fields.email).toHaveValue(validRegistration.email)
      expect(fields.displayName).toHaveValue(validRegistration.displayName)
      expect(fields.password).toHaveValue('')
      expect(fields.confirmPassword).toHaveValue('')

      expect(screen.getByRole('button', { name: 'Criar conta' })).toBeEnabled()
      expect(screen.queryByRole('heading', { name: 'Entrar' })).not.toBeInTheDocument()
      expect(mockedRegisterUser).toHaveBeenCalledOnce()
    },
  )

  it.each([
    {
      description: 'HTTP 500',
      error: new HttpError(500),
    },
    {
      description: 'transport failure',
      error: new HttpTransportError(new TypeError('Network unavailable')),
    },
    {
      description: 'invalid HTTP response',
      error: new HttpResponseError(201, 'Invalid JSON response'),
    },
    {
      description: 'invalid registration response',
      error: new TypeError('Invalid registration response'),
    },
  ])('preserves an unconfirmed registration outcome after $description', async ({ error }) => {
    const user = userEvent.setup()

    mockedRegisterUser.mockRejectedValueOnce(error)

    const { auth } = renderPage()

    fillValidForm()

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(
      await screen.findByText(
        'Não foi possível confirmar a criação da conta. Antes de tentar novamente, verifique se consegue entrar.',
      ),
    ).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Criar conta' })).toBeEnabled()
    expect(screen.queryByRole('heading', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(mockedRegisterUser).toHaveBeenCalledOnce()
    expect(auth.login).not.toHaveBeenCalled()
  })

  it('allows a new explicit registration attempt after a previous failure', async () => {
    const user = userEvent.setup()

    mockedRegisterUser.mockRejectedValueOnce(new HttpError(403))

    renderPage()

    const fields = fillValidForm()

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(
      await screen.findByText('A solicitação de cadastro foi recusada. Tente novamente.'),
    ).toBeInTheDocument()

    fireEvent.change(fields.password, {
      target: { value: validRegistration.password },
    })

    fireEvent.change(fields.confirmPassword, {
      target: { value: validRegistration.password },
    })

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument()

    expect(mockedRegisterUser).toHaveBeenCalledTimes(2)
  })

  it('cancels a pending registration when the page is unmounted', async () => {
    const user = userEvent.setup()
    const pending = createPendingRegistration()

    mockedRegisterUser.mockReturnValueOnce(pending.promise)

    const { unmount } = renderPage()

    fillValidForm()

    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    const signal = mockedRegisterUser.mock.calls[0]?.[1]

    expect(signal).toBeInstanceOf(AbortSignal)
    expect(signal?.aborted).toBe(false)

    unmount()

    expect(signal?.aborted).toBe(true)

    await act(async () => {
      pending.resolve(registrationResponse)

      await pending.promise
    })

    expect(mockedRegisterUser).toHaveBeenCalledOnce()
  })
})
