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

  const promise = new Promise<T>((resolvePromise) => {
    resolve = resolvePromise
  })

  return {
    promise,
    resolve,
  }
}

describe('AuthProvider operations', () => {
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

  describe('login', () => {
    it('serializes login operations and confirms the authenticated user', async () => {
      const pending = createDeferred<void>()
      const { result } = await renderUnauthenticated()

      loginMock.mockReturnValueOnce(pending.promise)
      getCurrentUserMock.mockResolvedValueOnce(user)

      let request!: Promise<void>

      act(() => {
        request = result.current.login(credentials)
      })

      expect(result.current.operation).toBe('logging-in')
      expect(result.current.state.status).toBe('unauthenticated')
      expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

      await act(async () => {
        await expect(result.current.login(credentials)).rejects.toThrow(
          'An authentication operation is already in progress',
        )

        await expect(result.current.logout()).rejects.toThrow(
          'An authentication operation is already in progress',
        )

        pending.resolve(undefined)

        await request
      })

      const signal = loginMock.mock.calls[0]?.[1]

      expect(loginMock).toHaveBeenCalledTimes(1)
      expect(loginMock).toHaveBeenCalledWith(credentials, expect.any(AbortSignal))
      expect(logoutMock).not.toHaveBeenCalled()

      expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
      expect(getCurrentUserMock).toHaveBeenNthCalledWith(2, signal)

      expect(result.current.state).toEqual({
        status: 'authenticated',
        user,
      })

      expect(result.current.operation).toBe('idle')
    })

    it.each([401, 403])(
      'preserves the unauthenticated state after login HTTP %s',
      async (status) => {
        const { result } = await renderUnauthenticated()
        const error = new HttpError(status)

        loginMock.mockRejectedValueOnce(error)

        await act(async () => {
          await expect(result.current.login(credentials)).rejects.toBe(error)
        })

        expect(result.current.state).toEqual({
          status: 'unauthenticated',
        })

        expect(result.current.operation).toBe('idle')
        expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
      },
    )

    it('marks the session as indeterminate after a login transport failure', async () => {
      const { result } = await renderUnauthenticated()
      const error = new HttpTransportError(new TypeError('Failed to fetch'))

      loginMock.mockRejectedValueOnce(error)

      await act(async () => {
        await expect(result.current.login(credentials)).rejects.toBe(error)
      })

      expect(result.current.state).toEqual({
        status: 'error',
        error,
      })

      expect(result.current.operation).toBe('idle')
    })

    it('remains unauthenticated when identity confirmation returns HTTP 401', async () => {
      const { result } = await renderUnauthenticated()
      const error = new HttpError(401)

      loginMock.mockResolvedValueOnce(undefined)
      getCurrentUserMock.mockRejectedValueOnce(error)

      await act(async () => {
        await expect(result.current.login(credentials)).rejects.toBe(error)
      })

      expect(result.current.state).toEqual({
        status: 'unauthenticated',
      })

      expect(result.current.operation).toBe('idle')
      expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
    })

    it.each([403, 500])(
      'marks the session as indeterminate when identity confirmation returns HTTP %s',
      async (status) => {
        const { result } = await renderUnauthenticated()
        const error = new HttpError(status)

        loginMock.mockResolvedValueOnce(undefined)
        getCurrentUserMock.mockRejectedValueOnce(error)

        await act(async () => {
          await expect(result.current.login(credentials)).rejects.toBe(error)
        })

        expect(result.current.state).toEqual({
          status: 'error',
          error,
        })

        expect(result.current.operation).toBe('idle')
        expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
      },
    )
  })

  describe('logout', () => {
    it('serializes logout operations and clears the authenticated identity', async () => {
      const pending = createDeferred<void>()
      const { result } = await renderAuthenticated()

      logoutMock.mockReturnValueOnce(pending.promise)

      let request!: Promise<void>

      act(() => {
        request = result.current.logout()
      })

      expect(result.current.operation).toBe('logging-out')
      expect(result.current.state).toEqual({
        status: 'authenticated',
        user,
      })

      await act(async () => {
        await expect(result.current.logout()).rejects.toThrow(
          'An authentication operation is already in progress',
        )

        await expect(result.current.login(credentials)).rejects.toThrow(
          'An authentication operation is already in progress',
        )

        pending.resolve(undefined)

        await request
      })

      expect(logoutMock).toHaveBeenCalledTimes(1)
      expect(logoutMock).toHaveBeenCalledWith(expect.any(AbortSignal))
      expect(loginMock).not.toHaveBeenCalled()

      expect(result.current.state).toEqual({
        status: 'unauthenticated',
      })

      expect(result.current.operation).toBe('idle')
    })

    it('preserves the authenticated identity after a forbidden logout', async () => {
      const { result } = await renderAuthenticated()
      const error = new HttpError(403)

      logoutMock.mockRejectedValueOnce(error)

      await act(async () => {
        await expect(result.current.logout()).rejects.toBe(error)
      })

      expect(result.current.state).toEqual({
        status: 'authenticated',
        user,
      })

      expect(result.current.operation).toBe('idle')
    })

    it.each([
      {
        description: 'HTTP 500',
        error: new HttpError(500),
      },
      {
        description: 'transport failure',
        error: new HttpTransportError(new TypeError('Failed to fetch')),
      },
    ])('marks the session as indeterminate after logout $description', async ({ error }) => {
      const { result } = await renderAuthenticated()

      logoutMock.mockRejectedValueOnce(error)

      await act(async () => {
        await expect(result.current.logout()).rejects.toBe(error)
      })

      expect(result.current.state).toEqual({
        status: 'error',
        error,
      })

      expect(result.current.operation).toBe('idle')
    })
  })

  describe('operation preconditions', () => {
    it('rejects login and logout while the session is being checked', async () => {
      const pending = createDeferred<typeof user>()

      getCurrentUserMock.mockReturnValueOnce(pending.promise)

      const { result } = renderHook(() => useAuth(), {
        wrapper: AuthProvider,
      })

      expect(result.current.state.status).toBe('checking')

      await expect(result.current.login(credentials)).rejects.toThrow(
        'Authentication operation is not allowed in the current state',
      )

      await expect(result.current.logout()).rejects.toThrow(
        'Authentication operation is not allowed in the current state',
      )

      expect(loginMock).not.toHaveBeenCalled()
      expect(logoutMock).not.toHaveBeenCalled()
      expect(result.current.operation).toBe('idle')
    })

    it('rejects login when the user is already authenticated', async () => {
      const { result } = await renderAuthenticated()

      await expect(result.current.login(credentials)).rejects.toThrow(
        'Authentication operation is not allowed in the current state',
      )

      expect(loginMock).not.toHaveBeenCalled()
    })

    it('rejects logout when the user is unauthenticated', async () => {
      const { result } = await renderUnauthenticated()

      await expect(result.current.logout()).rejects.toThrow(
        'Authentication operation is not allowed in the current state',
      )

      expect(logoutMock).not.toHaveBeenCalled()
    })
  })

  describe('operation cancellation', () => {
    it.each(['login', 'logout'] as const)(
      'cancels a pending %s when the provider is unmounted',
      async (operation) => {
        const pending = createDeferred<void>()

        const { result, unmount } =
          operation === 'login' ? await renderUnauthenticated() : await renderAuthenticated()

        if (operation === 'login') {
          loginMock.mockReturnValueOnce(pending.promise)
        } else {
          logoutMock.mockReturnValueOnce(pending.promise)
        }

        let request!: Promise<void>

        act(() => {
          request =
            operation === 'login' ? result.current.login(credentials) : result.current.logout()
        })

        const signal =
          operation === 'login' ? loginMock.mock.calls[0]?.[1] : logoutMock.mock.calls[0]?.[0]

        expect(signal?.aborted).toBe(false)

        unmount()

        expect(signal?.aborted).toBe(true)

        const rejection = expect(request).rejects.toBe(signal?.reason)

        pending.resolve(undefined)

        await rejection

        expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
      },
    )

    it('cancels identity confirmation when the provider is unmounted', async () => {
      const pending = createDeferred<typeof user>()
      const { result, unmount } = await renderUnauthenticated()

      loginMock.mockResolvedValueOnce(undefined)
      getCurrentUserMock.mockReturnValueOnce(pending.promise)

      let request!: Promise<void>

      await act(async () => {
        request = result.current.login(credentials)
      })

      expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

      const signal = getCurrentUserMock.mock.calls[1]?.[0]

      expect(signal?.aborted).toBe(false)

      unmount()

      expect(signal?.aborted).toBe(true)

      const rejection = expect(request).rejects.toBe(signal?.reason)

      pending.resolve(user)

      await rejection
    })
  })
})
