import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getCurrentUser, login, logout } from './authApi'

function createJsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

function createCsrfResponse(token = 'example-csrf-token'): Response {
  return createJsonResponse({
    headerName: 'X-Metopa-CSRF',
    token,
  })
}

function createProblemResponse(status: number): Response {
  return new Response(JSON.stringify({ status }), {
    status,
    headers: {
      'Content-Type': 'application/problem+json',
    },
  })
}

describe('Authentication API', () => {
  const fetchMock = vi.fn<typeof fetch>()

  const credentials = {
    username: 'reader',
    password: 'example&password=+',
  }

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe('getCurrentUser', () => {
    it('retrieves the current authenticated user', async () => {
      const controller = new AbortController()

      fetchMock.mockResolvedValue(
        createJsonResponse({
          username: 'reader',
          additionalField: 'ignored',
        }),
      )

      await expect(getCurrentUser(controller.signal)).resolves.toEqual({
        username: 'reader',
      })

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/auth/me',
        expect.objectContaining({
          method: 'GET',
          cache: 'no-store',
          credentials: 'same-origin',
          redirect: 'error',
          signal: controller.signal,
        }),
      )
    })

    it.each([
      {
        description: 'null payload',
        payload: null,
      },
      {
        description: 'primitive payload',
        payload: 'reader',
      },
      {
        description: 'array payload',
        payload: [],
      },
      {
        description: 'missing username',
        payload: {},
      },
      {
        description: 'non-string username',
        payload: {
          username: 123,
        },
      },
      {
        description: 'blank username',
        payload: {
          username: '   ',
        },
      },
    ])('rejects malformed user responses: $description', async ({ payload }) => {
      fetchMock.mockResolvedValue(createJsonResponse(payload))

      const request = getCurrentUser()

      await expect(request).rejects.toBeInstanceOf(TypeError)
      await expect(request).rejects.toThrow('Invalid current user response')

      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it.each([401, 403, 500])(
      'propagates HTTP %s without interpreting the authentication state',
      async (status) => {
        fetchMock.mockResolvedValue(createProblemResponse(status))

        await expect(getCurrentUser()).rejects.toMatchObject({
          name: 'HttpError',
          status,
          problem: {
            status,
          },
        })

        expect(fetchMock).toHaveBeenCalledTimes(1)
      },
    )
  })

  describe('login', () => {
    it('retrieves a CSRF token before submitting URL-encoded credentials', async () => {
      const controller = new AbortController()

      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(new Response(null, { status: 200 }))

      await expect(login(credentials, controller.signal)).resolves.toBeUndefined()

      expect(fetchMock).toHaveBeenCalledTimes(2)

      expect(fetchMock).toHaveBeenNthCalledWith(
        1,
        '/api/auth/csrf',
        expect.objectContaining({
          method: 'GET',
          signal: controller.signal,
        }),
      )

      expect(fetchMock).toHaveBeenNthCalledWith(
        2,
        '/api/auth/login',
        expect.objectContaining({
          method: 'POST',
          credentials: 'same-origin',
          redirect: 'error',
          signal: controller.signal,
        }),
      )

      const requestOptions = fetchMock.mock.calls[1]?.[1]
      const headers = new Headers(requestOptions?.headers)

      expect(requestOptions?.body).toBeInstanceOf(URLSearchParams)
      expect(requestOptions?.body?.toString()).toBe(
        'username=reader&password=example%26password%3D%2B',
      )

      expect(headers.get('X-Metopa-CSRF')).toBe('example-csrf-token')
      expect(headers.has('Content-Type')).toBe(false)
    })

    it.each([401, 403])('propagates login failures with HTTP %s', async (status) => {
      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(createProblemResponse(status))

      await expect(login(credentials)).rejects.toMatchObject({
        name: 'HttpError',
        status,
      })

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })
  })

  describe('logout', () => {
    it('retrieves a CSRF token before submitting the logout request', async () => {
      const controller = new AbortController()

      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(new Response(null, { status: 200 }))

      await expect(logout(controller.signal)).resolves.toBeUndefined()

      expect(fetchMock).toHaveBeenCalledTimes(2)

      expect(fetchMock).toHaveBeenNthCalledWith(
        1,
        '/api/auth/csrf',
        expect.objectContaining({
          method: 'GET',
          signal: controller.signal,
        }),
      )

      expect(fetchMock).toHaveBeenNthCalledWith(
        2,
        '/api/auth/logout',
        expect.objectContaining({
          method: 'POST',
          credentials: 'same-origin',
          redirect: 'error',
          signal: controller.signal,
        }),
      )

      const requestOptions = fetchMock.mock.calls[1]?.[1]
      const headers = new Headers(requestOptions?.headers)

      expect(headers.get('X-Metopa-CSRF')).toBe('example-csrf-token')
      expect(requestOptions?.body).toBeUndefined()
    })

    it('propagates a forbidden logout response without retrying', async () => {
      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(createProblemResponse(403))

      await expect(logout()).rejects.toMatchObject({
        name: 'HttpError',
        status: 403,
      })

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })
  })

  describe.each([
    {
      operation: 'login',
      execute: (signal?: AbortSignal) => login(credentials, signal),
    },
    {
      operation: 'logout',
      execute: (signal?: AbortSignal) => logout(signal),
    },
  ])('$operation CSRF protection', ({ execute }) => {
    it('does not submit the mutation when CSRF retrieval fails', async () => {
      fetchMock.mockResolvedValue(createProblemResponse(500))

      await expect(execute()).rejects.toMatchObject({
        name: 'HttpError',
        status: 500,
      })

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/auth/csrf')
    })

    it('does not submit the mutation when CSRF retrieval is cancelled', async () => {
      const controller = new AbortController()

      controller.abort()

      fetchMock.mockRejectedValue(controller.signal.reason)

      await expect(execute(controller.signal)).rejects.toBe(controller.signal.reason)

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock.mock.calls[0]?.[1]?.signal).toBe(controller.signal)
    })
  })

  it('retrieves separate CSRF tokens for login and logout', async () => {
    fetchMock
      .mockResolvedValueOnce(createCsrfResponse('login-token'))
      .mockResolvedValueOnce(new Response(null, { status: 200 }))
      .mockResolvedValueOnce(createCsrfResponse('logout-token'))
      .mockResolvedValueOnce(new Response(null, { status: 200 }))

    await login(credentials)
    await logout()

    expect(fetchMock).toHaveBeenCalledTimes(4)

    expect(fetchMock.mock.calls.map(([path]) => path)).toEqual([
      '/api/auth/csrf',
      '/api/auth/login',
      '/api/auth/csrf',
      '/api/auth/logout',
    ])

    const loginHeaders = new Headers(fetchMock.mock.calls[1]?.[1]?.headers)
    const logoutHeaders = new Headers(fetchMock.mock.calls[3]?.[1]?.headers)

    expect(loginHeaders.get('X-Metopa-CSRF')).toBe('login-token')
    expect(logoutHeaders.get('X-Metopa-CSRF')).toBe('logout-token')
  })
})
