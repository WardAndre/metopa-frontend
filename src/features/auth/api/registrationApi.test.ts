import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { registerUser } from './registrationApi'

function createJsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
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

describe('Registration API', () => {
  const fetchMock = vi.fn<typeof fetch>()

  const userId = '550e8400-e29b-41d4-a716-446655440000'

  const registration = {
    username: 'reader',
    email: 'reader@example.com',
    displayName: 'Metopa Reader',
    password: 'StrongPassword123!',
  }

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('retrieves a CSRF token before submitting the registration request', async () => {
    const controller = new AbortController()

    fetchMock.mockResolvedValueOnce(createCsrfResponse()).mockResolvedValueOnce(
      createJsonResponse(
        {
          id: userId,
          additionalField: 'ignored',
        },
        201,
      ),
    )

    await expect(registerUser(registration, controller.signal)).resolves.toEqual({
      id: userId,
    })

    expect(fetchMock).toHaveBeenCalledTimes(2)

    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      '/api/auth/csrf',
      expect.objectContaining({
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        redirect: 'error',
        signal: controller.signal,
      }),
    )

    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      '/api/users',
      expect.objectContaining({
        method: 'POST',
        credentials: 'same-origin',
        redirect: 'error',
        signal: controller.signal,
      }),
    )

    const requestOptions = fetchMock.mock.calls[1]?.[1]
    const headers = new Headers(requestOptions?.headers)

    expect(requestOptions?.body).toBe(JSON.stringify(registration))

    expect(headers.get('Content-Type')).toBe('application/json')
    expect(headers.get('X-Metopa-CSRF')).toBe('example-csrf-token')
  })

  it('submits only the fields defined by the registration contract', async () => {
    const request = {
      ...registration,
      confirmPassword: registration.password,
      role: 'ADMIN',
    }

    fetchMock
      .mockResolvedValueOnce(createCsrfResponse())
      .mockResolvedValueOnce(createJsonResponse({ id: userId }, 201))

    await registerUser(request)

    expect(fetchMock.mock.calls[1]?.[1]?.body).toBe(JSON.stringify(registration))
  })

  it('preserves identification fields for backend normalization', async () => {
    const request = {
      ...registration,
      username: '  Reader  ',
      email: '  Reader@Example.com  ',
      displayName: '  Metopa Reader  ',
    }

    fetchMock
      .mockResolvedValueOnce(createCsrfResponse())
      .mockResolvedValueOnce(createJsonResponse({ id: userId }, 201))

    await registerUser(request)

    expect(fetchMock.mock.calls[1]?.[1]?.body).toBe(JSON.stringify(request))
  })

  describe('password preservation', () => {
    it.each([
      {
        description: 'leading and trailing spaces',
        password: '  Strong Password123!  ',
      },
      {
        description: '128 ASCII characters',
        password: 'a'.repeat(128),
      },
      {
        description: '128 multibyte characters',
        password: 'é'.repeat(128),
      },
      {
        description: 'decomposed Unicode characters',
        password: 'e\u0301'.repeat(64),
      },
      {
        description: 'special characters',
        password: 'example&password=+^',
      },
    ])('preserves passwords containing $description', async ({ password }) => {
      const request = {
        ...registration,
        password,
      }

      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(createJsonResponse({ id: userId }, 201))

      await expect(registerUser(request)).resolves.toEqual({
        id: userId,
      })

      expect(fetchMock.mock.calls[1]?.[1]?.body).toBe(JSON.stringify(request))
    })
  })

  describe('response validation', () => {
    it.each([
      {
        description: 'null payload',
        payload: null,
      },
      {
        description: 'primitive payload',
        payload: userId,
      },
      {
        description: 'array payload',
        payload: [{ id: userId }],
      },
      {
        description: 'missing identifier',
        payload: {},
      },
      {
        description: 'non-string identifier',
        payload: { id: 123 },
      },
      {
        description: 'blank identifier',
        payload: { id: '   ' },
      },
      {
        description: 'incomplete UUID',
        payload: { id: '550e8400-e29b-41d4' },
      },
      {
        description: 'invalid UUID characters',
        payload: { id: '550e8400-e29b-41d4-a716-44665544000g' },
      },
      {
        description: 'UUID with surrounding whitespace',
        payload: { id: ` ${userId} ` },
      },
    ])('rejects malformed registration responses: $description', async ({ payload }) => {
      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(createJsonResponse(payload, 201))

      const request = registerUser(registration)

      await expect(request).rejects.toBeInstanceOf(TypeError)
      await expect(request).rejects.toThrow('Invalid registration response')

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })

    it('propagates an empty successful response error', async () => {
      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(new Response(null, { status: 201 }))

      await expect(registerUser(registration)).rejects.toMatchObject({
        name: 'HttpResponseError',
        status: 201,
      })

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })

    it('propagates an invalid JSON response error', async () => {
      fetchMock.mockResolvedValueOnce(createCsrfResponse()).mockResolvedValueOnce(
        new Response('invalid-json', {
          status: 201,
          headers: {
            'Content-Type': 'application/json',
          },
        }),
      )

      await expect(registerUser(registration)).rejects.toMatchObject({
        name: 'HttpResponseError',
        status: 201,
      })

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })
  })

  describe('registration failures', () => {
    it.each([400, 403, 409, 500])('propagates HTTP %s without retrying', async (status) => {
      fetchMock
        .mockResolvedValueOnce(createCsrfResponse())
        .mockResolvedValueOnce(createProblemResponse(status))

      await expect(registerUser(registration)).rejects.toMatchObject({
        name: 'HttpError',
        status,
        problem: {
          status,
        },
      })

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })

    it('propagates transport failures without retrying', async () => {
      const error = new TypeError('Failed to fetch')

      fetchMock.mockResolvedValueOnce(createCsrfResponse()).mockRejectedValueOnce(error)

      await expect(registerUser(registration)).rejects.toMatchObject({
        name: 'HttpTransportError',
        cause: error,
      })

      expect(fetchMock).toHaveBeenCalledTimes(2)
    })

    it('preserves cancellation during registration', async () => {
      const controller = new AbortController()
      const reason = new DOMException('Request aborted', 'AbortError')

      fetchMock.mockResolvedValueOnce(createCsrfResponse()).mockImplementationOnce(async () => {
        controller.abort(reason)
        throw reason
      })

      await expect(registerUser(registration, controller.signal)).rejects.toBe(reason)

      expect(fetchMock).toHaveBeenCalledTimes(2)
      expect(fetchMock.mock.calls[1]?.[1]?.signal).toBe(controller.signal)
    })
  })

  describe('CSRF protection', () => {
    it('does not submit registration when CSRF retrieval fails', async () => {
      fetchMock.mockResolvedValue(createProblemResponse(500))

      await expect(registerUser(registration)).rejects.toMatchObject({
        name: 'HttpError',
        status: 500,
      })

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/auth/csrf')
    })

    it('does not submit registration when CSRF retrieval fails at the transport level', async () => {
      fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))

      await expect(registerUser(registration)).rejects.toMatchObject({
        name: 'HttpTransportError',
      })

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/auth/csrf')
    })

    it('does not submit registration when the CSRF response is invalid', async () => {
      fetchMock.mockResolvedValue(
        createJsonResponse({
          headerName: 'X-Metopa-CSRF',
        }),
      )

      await expect(registerUser(registration)).rejects.toThrow('Invalid CSRF token response')

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/auth/csrf')
    })

    it('does not submit registration when CSRF retrieval is cancelled', async () => {
      const controller = new AbortController()

      controller.abort()

      fetchMock.mockRejectedValue(controller.signal.reason)

      await expect(registerUser(registration, controller.signal)).rejects.toBe(
        controller.signal.reason,
      )

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock.mock.calls[0]?.[1]?.signal).toBe(controller.signal)
    })

    it('retrieves a fresh CSRF token for each registration request', async () => {
      fetchMock
        .mockResolvedValueOnce(createCsrfResponse('first-token'))
        .mockResolvedValueOnce(createJsonResponse({ id: userId }, 201))
        .mockResolvedValueOnce(createCsrfResponse('second-token'))
        .mockResolvedValueOnce(createJsonResponse({ id: userId }, 201))

      await registerUser(registration)
      await registerUser(registration)

      expect(fetchMock).toHaveBeenCalledTimes(4)

      expect(fetchMock.mock.calls.map(([path]) => path)).toEqual([
        '/api/auth/csrf',
        '/api/users',
        '/api/auth/csrf',
        '/api/users',
      ])

      const firstHeaders = new Headers(fetchMock.mock.calls[1]?.[1]?.headers)
      const secondHeaders = new Headers(fetchMock.mock.calls[3]?.[1]?.headers)

      expect(firstHeaders.get('X-Metopa-CSRF')).toBe('first-token')
      expect(secondHeaders.get('X-Metopa-CSRF')).toBe('second-token')
    })
  })
})
