import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AuthProvider from './AuthProvider'
import { useAuth } from '../../features/auth/authContext'
import { getCurrentUser, login, logout, type CurrentUser } from '../../features/auth/api/authApi'
import { HttpError, HttpTransportError } from '../../shared/api/httpError'

vi.mock('../../features/auth/api/authApi', () => ({
  getCurrentUser: vi.fn(),
  login: vi.fn(),
  logout: vi.fn(),
}))

function createDeferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason: unknown) => void

  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })

  return {
    promise,
    resolve,
    reject,
  }
}

describe('AuthProvider session revalidation', () => {
  const getCurrentUserMock = vi.mocked(getCurrentUser)
  const loginMock = vi.mocked(login)
  const logoutMock = vi.mocked(logout)

  const user: CurrentUser = {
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
    logoutMock.mockReset()
  })

  async function renderAuthenticated() {
    getCurrentUserMock.mockResolvedValueOnce(user)

    const hook = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(hook.result.current.state.status).toBe('authenticated')
    })

    return hook
  }

  async function renderUnauthenticated() {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    const hook = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(hook.result.current.state.status).toBe('unauthenticated')
    })

    return hook
  }

  async function renderIndeterminate() {
    getCurrentUserMock.mockRejectedValueOnce(new HttpError(500))

    const hook = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(hook.result.current.state.status).toBe('error')
    })

    return hook
  }

  it('serializes session revalidation and detects an expired session', async () => {
    const pending = createDeferred<typeof user>()
    const { result } = await renderAuthenticated()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    let request!: Promise<void>

    act(() => {
      request = result.current.refreshSession()
    })

    expect(result.current.operation).toBe('refreshing')

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user,
    })

    await act(async () => {
      await expect(result.current.refreshSession()).rejects.toThrow(
        'An authentication operation is already in progress',
      )

      await expect(result.current.login(credentials)).rejects.toThrow(
        'An authentication operation is already in progress',
      )

      await expect(result.current.logout()).rejects.toThrow(
        'An authentication operation is already in progress',
      )

      pending.reject(new HttpError(401))

      await expect(request).resolves.toBeUndefined()
    })

    expect(result.current.state).toEqual({
      status: 'unauthenticated',
    })

    expect(result.current.operation).toBe('idle')
    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
    expect(loginMock).not.toHaveBeenCalled()
    expect(logoutMock).not.toHaveBeenCalled()
  })

  it('recognizes a newly authenticated session after revalidation', async () => {
    const { result } = await renderUnauthenticated()

    getCurrentUserMock.mockResolvedValueOnce(user)

    await act(async () => {
      await result.current.refreshSession()
    })

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user,
    })

    expect(result.current.operation).toBe('idle')
  })

  it('recovers an indeterminate session as authenticated', async () => {
    const { result } = await renderIndeterminate()

    getCurrentUserMock.mockResolvedValueOnce(user)

    await act(async () => {
      await result.current.refreshSession()
    })

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user,
    })

    expect(result.current.operation).toBe('idle')
  })

  it('recovers an indeterminate session as unauthenticated', async () => {
    const { result } = await renderIndeterminate()

    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    await act(async () => {
      await expect(result.current.refreshSession()).resolves.toBeUndefined()
    })

    expect(result.current.state).toEqual({
      status: 'unauthenticated',
    })

    expect(result.current.operation).toBe('idle')
  })

  it.each([
    {
      description: 'HTTP 403',
      error: new HttpError(403),
    },
    {
      description: 'HTTP 500',
      error: new HttpError(500),
    },
    {
      description: 'transport failure',
      error: new HttpTransportError(new TypeError('Failed to fetch')),
    },
  ])('marks the session as indeterminate after revalidation $description', async ({ error }) => {
    const { result } = await renderAuthenticated()

    getCurrentUserMock.mockRejectedValueOnce(error)

    await act(async () => {
      await expect(result.current.refreshSession()).rejects.toBe(error)
    })

    expect(result.current.state).toEqual({
      status: 'error',
      error,
    })

    expect(result.current.operation).toBe('idle')
  })

  it('allows another revalidation after a previous failure', async () => {
    const { result } = await renderAuthenticated()
    const error = new HttpError(500)

    getCurrentUserMock.mockRejectedValueOnce(error).mockResolvedValueOnce(user)

    await act(async () => {
      await expect(result.current.refreshSession()).rejects.toBe(error)
    })

    expect(result.current.state.status).toBe('error')

    await act(async () => {
      await result.current.refreshSession()
    })

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user,
    })

    expect(result.current.operation).toBe('idle')
    expect(getCurrentUserMock).toHaveBeenCalledTimes(3)
  })

  it('rejects revalidation while session initialization is pending', async () => {
    const pending = createDeferred<typeof user>()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    expect(result.current.state.status).toBe('checking')

    await expect(result.current.refreshSession()).rejects.toThrow(
      'Authentication operation is not allowed in the current state',
    )

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
  })

  it.each(['login', 'logout'] as const)(
    'rejects revalidation while %s is pending',
    async (operation) => {
      const pending = createDeferred<void>()

      const { result } =
        operation === 'login' ? await renderUnauthenticated() : await renderAuthenticated()

      if (operation === 'login') {
        loginMock.mockReturnValueOnce(pending.promise)
        getCurrentUserMock.mockResolvedValueOnce(user)
      } else {
        logoutMock.mockReturnValueOnce(pending.promise)
      }

      let request!: Promise<void>

      act(() => {
        request =
          operation === 'login' ? result.current.login(credentials) : result.current.logout()
      })

      await act(async () => {
        await expect(result.current.refreshSession()).rejects.toThrow(
          'An authentication operation is already in progress',
        )

        expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

        pending.resolve(undefined)

        await request
      })

      expect(result.current.operation).toBe('idle')
    },
  )

  it('cancels session revalidation when the provider is unmounted', async () => {
    const pending = createDeferred<typeof user>()
    const { result, unmount } = await renderAuthenticated()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    let request!: Promise<void>

    act(() => {
      request = result.current.refreshSession()
    })

    const signal = getCurrentUserMock.mock.calls[1]?.[0]

    expect(signal?.aborted).toBe(false)

    unmount()

    expect(signal?.aborted).toBe(true)

    const rejection = expect(request).rejects.toBe(signal?.reason)

    pending.resolve(user)

    await rejection
  })
})
