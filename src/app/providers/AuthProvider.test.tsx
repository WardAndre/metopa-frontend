import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AuthProvider from './AuthProvider'
import { useAuth } from '../../features/auth/authContext'
import { getCurrentUser, type CurrentUser } from '../../features/auth/api/authApi'
import { HttpError, HttpResponseError, HttpTransportError } from '../../shared/api/httpError'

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

describe('AuthProvider', () => {
  const getCurrentUserMock = vi.mocked(getCurrentUser)

  beforeEach(() => {
    getCurrentUserMock.mockReset()
  })

  it('rejects authentication context access outside the provider', () => {
    expect(() => renderHook(() => useAuth())).toThrow('useAuth must be used within an AuthProvider')
  })

  it('starts in the checking state while session initialization is pending', () => {
    const pending = createDeferred<CurrentUser>()

    getCurrentUserMock.mockReturnValue(pending.promise)

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    expect(result.current.state).toEqual({
      status: 'checking',
    })

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
  })

  it('establishes the authenticated state when the current user is retrieved', async () => {
    const user: CurrentUser = {
      username: 'reader',
      roles: ['USER'],
    }

    getCurrentUserMock.mockResolvedValue(user)

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: 'authenticated',
        user,
      })
    })

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
    expect(getCurrentUserMock).toHaveBeenCalledWith(expect.any(AbortSignal))
  })

  it('establishes the unauthenticated state when the server returns HTTP 401', async () => {
    getCurrentUserMock.mockRejectedValue(new HttpError(401))

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: 'unauthenticated',
      })
    })

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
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
    {
      description: 'invalid HTTP response',
      error: new HttpResponseError(200, 'Expected a JSON response'),
    },
    {
      description: 'invalid user response',
      error: new TypeError('Invalid current user response'),
    },
  ])('preserves an indeterminate session state after $description', async ({ error }) => {
    getCurrentUserMock.mockRejectedValue(error)

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: 'error',
        error,
      })
    })

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
  })

  it('cancels session initialization when the provider is unmounted', () => {
    const pending = createDeferred<CurrentUser>()

    getCurrentUserMock.mockReturnValue(pending.promise)

    const { unmount } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    const signal = getCurrentUserMock.mock.calls[0]?.[0]

    expect(signal?.aborted).toBe(false)

    unmount()

    expect(signal?.aborted).toBe(true)
  })

  it.each(['success', 'failure'] as const)(
    'ignores an obsolete initialization %s under StrictMode',
    async (outcome) => {
      const previous = createDeferred<CurrentUser>()
      const current = createDeferred<CurrentUser>()

      getCurrentUserMock.mockReturnValueOnce(previous.promise).mockReturnValueOnce(current.promise)

      const { result } = renderHook(() => useAuth(), {
        wrapper: AuthProvider,
        reactStrictMode: true,
      })

      expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

      const previousSignal = getCurrentUserMock.mock.calls[0]?.[0]
      const currentSignal = getCurrentUserMock.mock.calls[1]?.[0]

      expect(previousSignal?.aborted).toBe(true)
      expect(currentSignal?.aborted).toBe(false)

      await act(async () => {
        current.resolve({
          username: 'current-reader',
          roles: ['USER'],
        })
      })

      expect(result.current.state).toEqual({
        status: 'authenticated',
        user: {
          username: 'current-reader',
          roles: ['USER'],
        },
      })

      await act(async () => {
        if (outcome === 'success') {
          previous.resolve({
            username: 'obsolete-reader',
            roles: ['USER', 'ADMIN'],
          })
        } else {
          previous.reject(new HttpError(401))
        }
      })

      expect(result.current.state).toEqual({
        status: 'authenticated',
        user: {
          username: 'current-reader',
          roles: ['USER'],
        },
      })
    },
  )
})
