import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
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

describe('AuthProvider visibility revalidation', () => {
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

  let visibilityState: DocumentVisibilityState

  beforeEach(() => {
    getCurrentUserMock.mockReset()
    loginMock.mockReset()
    logoutMock.mockReset()

    visibilityState = 'visible'

    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibilityState)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  function dispatchVisibilityChange(nextState: DocumentVisibilityState): void {
    visibilityState = nextState

    document.dispatchEvent(new Event('visibilitychange'))
  }

  async function returnToVisibleTab(): Promise<void> {
    await act(async () => {
      dispatchVisibilityChange('hidden')
      dispatchVisibilityChange('visible')
    })
  }

  async function renderSession(
    initialStatus: 'authenticated' | 'unauthenticated' | 'error' = 'authenticated',
  ) {
    if (initialStatus === 'authenticated') {
      getCurrentUserMock.mockResolvedValueOnce(user)
    } else if (initialStatus === 'unauthenticated') {
      getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))
    } else {
      getCurrentUserMock.mockRejectedValueOnce(new HttpError(500))
    }

    const hook = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    await waitFor(() => {
      expect(hook.result.current.state.status).toBe(initialStatus)
    })

    return hook
  }

  it('does not trigger additional session requests on initialization or when the tab becomes hidden', async () => {
    const { result } = await renderSession()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

    await act(async () => {
      dispatchVisibilityChange('hidden')
    })

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user,
    })

    expect(result.current.operation).toBe('idle')
  })

  it('revalidates the authenticated identity when the tab becomes visible', async () => {
    const { result } = await renderSession()

    const updatedUser: CurrentUser = {
      username: 'another-reader',
      roles: ['USER', 'ADMIN'],
    }

    getCurrentUserMock.mockResolvedValueOnce(updatedUser)

    await returnToVisibleTab()

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user: updatedUser,
    })

    expect(result.current.operation).toBe('idle')
    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

    expect(getCurrentUserMock).toHaveBeenNthCalledWith(2, expect.any(AbortSignal))
  })

  it('detects an expired or terminated session when the tab becomes visible', async () => {
    const { result } = await renderSession()

    getCurrentUserMock.mockRejectedValueOnce(new HttpError(401))

    await returnToVisibleTab()

    expect(result.current.state).toEqual({
      status: 'unauthenticated',
    })

    expect(result.current.operation).toBe('idle')
    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

    expect(loginMock).not.toHaveBeenCalled()
    expect(logoutMock).not.toHaveBeenCalled()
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
  ])(
    'preserves an indeterminate session after automatic revalidation $description',
    async ({ error }) => {
      const { result } = await renderSession()

      getCurrentUserMock.mockRejectedValueOnce(error)

      await returnToVisibleTab()

      expect(result.current.state).toEqual({
        status: 'error',
        error,
      })

      expect(result.current.operation).toBe('idle')
      expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

      await returnToVisibleTab()

      expect(getCurrentUserMock).toHaveBeenCalledTimes(2)
    },
  )

  it.each(['unauthenticated', 'error'] as const)(
    'does not automatically revalidate a session in the %s state',
    async (status) => {
      const { result } = await renderSession(status)

      await returnToVisibleTab()

      expect(result.current.state.status).toBe(status)
      expect(result.current.operation).toBe('idle')
      expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
    },
  )

  it('does not automatically revalidate while session initialization is pending', async () => {
    const pending = createDeferred<typeof user>()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    })

    expect(result.current.state.status).toBe('checking')

    await returnToVisibleTab()

    expect(result.current.state.status).toBe('checking')
    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

    await act(async () => {
      pending.resolve(user)
    })

    expect(result.current.state.status).toBe('authenticated')
  })

  it('does not start another revalidation while an automatic refresh is pending', async () => {
    const pending = createDeferred<typeof user>()
    const { result } = await renderSession()

    getCurrentUserMock.mockReturnValueOnce(pending.promise)

    act(() => {
      dispatchVisibilityChange('hidden')
      dispatchVisibilityChange('visible')
    })

    expect(result.current.operation).toBe('refreshing')
    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

    await returnToVisibleTab()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(2)

    await act(async () => {
      pending.resolve(user)
    })

    expect(result.current.state).toEqual({
      status: 'authenticated',
      user,
    })

    expect(result.current.operation).toBe('idle')
  })

  it.each(['login', 'logout'] as const)(
    'does not automatically revalidate while %s is pending',
    async (operation) => {
      const pending = createDeferred<void>()

      const { result } = await renderSession(
        operation === 'login' ? 'unauthenticated' : 'authenticated',
      )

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

      await returnToVisibleTab()

      expect(getCurrentUserMock).toHaveBeenCalledTimes(1)

      await act(async () => {
        pending.resolve(undefined)

        await request
      })

      expect(result.current.operation).toBe('idle')

      expect(getCurrentUserMock).toHaveBeenCalledTimes(operation === 'login' ? 2 : 1)
    },
  )

  it('removes the visibility listener when the provider is unmounted', async () => {
    const addEventListenerMock = vi.spyOn(document, 'addEventListener')
    const removeEventListenerMock = vi.spyOn(document, 'removeEventListener')

    const { unmount } = await renderSession()

    const registeredListener = addEventListenerMock.mock.calls.find(
      ([eventName]) => eventName === 'visibilitychange',
    )?.[1]

    expect(registeredListener).toBeDefined()

    unmount()

    expect(removeEventListenerMock).toHaveBeenCalledWith('visibilitychange', registeredListener)

    await returnToVisibleTab()

    expect(getCurrentUserMock).toHaveBeenCalledTimes(1)
  })
})
