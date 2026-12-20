import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchCsrfHeaders } from './csrf'
import { HttpError, HttpTransportError } from './httpError'

function createJsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

describe('CSRF infrastructure', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('retrieves a CSRF token and constructs the server-defined header', async () => {
    fetchMock.mockResolvedValue(
      createJsonResponse({
        headerName: 'X-CSRF-TOKEN',
        token: 'example-csrf-token',
        parameterName: '_csrf',
      }),
    )

    const headers = await fetchCsrfHeaders()

    expect(headers).toBeInstanceOf(Headers)
    expect(headers.get('X-CSRF-TOKEN')).toBe('example-csrf-token')

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/auth/csrf',
      expect.objectContaining({
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        redirect: 'error',
      }),
    )

    const requestHeaders = new Headers(fetchMock.mock.calls[0]?.[1]?.headers)

    expect(requestHeaders.get('Accept')).toBe('application/json, application/problem+json')
    expect(requestHeaders.has('Content-Type')).toBe(false)
    expect(requestHeaders.has('X-CSRF-TOKEN')).toBe(false)
  })

  it('supports a custom CSRF header name returned by the server', async () => {
    fetchMock.mockResolvedValue(
      createJsonResponse({
        headerName: 'X-Metopa-CSRF',
        token: 'custom-token',
      }),
    )

    const headers = await fetchCsrfHeaders()

    expect(headers.get('X-Metopa-CSRF')).toBe('custom-token')
    expect(headers.has('X-CSRF-TOKEN')).toBe(false)
  })

  it('retrieves a fresh CSRF token on every invocation', async () => {
    fetchMock
      .mockResolvedValueOnce(
        createJsonResponse({
          headerName: 'X-CSRF-TOKEN',
          token: 'first-token',
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          headerName: 'X-CSRF-TOKEN',
          token: 'second-token',
        }),
      )

    const firstHeaders = await fetchCsrfHeaders()
    const secondHeaders = await fetchCsrfHeaders()

    expect(firstHeaders.get('X-CSRF-TOKEN')).toBe('first-token')
    expect(secondHeaders.get('X-CSRF-TOKEN')).toBe('second-token')
    expect(firstHeaders).not.toBe(secondHeaders)

    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it.each([
    {
      description: 'null payload',
      payload: null,
    },
    {
      description: 'primitive payload',
      payload: 'invalid-payload',
    },
    {
      description: 'array payload',
      payload: [],
    },
    {
      description: 'missing header name',
      payload: {
        token: 'example-token',
      },
    },
    {
      description: 'non-string header name',
      payload: {
        headerName: 123,
        token: 'example-token',
      },
    },
    {
      description: 'blank header name',
      payload: {
        headerName: '   ',
        token: 'example-token',
      },
    },
    {
      description: 'missing token',
      payload: {
        headerName: 'X-CSRF-TOKEN',
      },
    },
    {
      description: 'non-string token',
      payload: {
        headerName: 'X-CSRF-TOKEN',
        token: 123,
      },
    },
    {
      description: 'blank token',
      payload: {
        headerName: 'X-CSRF-TOKEN',
        token: '   ',
      },
    },
    {
      description: 'invalid header name',
      payload: {
        headerName: 'Invalid Header Name',
        token: 'example-token',
      },
    },
    {
      description: 'invalid header value',
      payload: {
        headerName: 'X-CSRF-TOKEN',
        token: 'invalid\nvalue',
      },
    },
  ])('rejects malformed CSRF responses: $description', async ({ payload }) => {
    fetchMock.mockResolvedValue(createJsonResponse(payload))

    const request = fetchCsrfHeaders()

    await expect(request).rejects.toBeInstanceOf(TypeError)
    await expect(request).rejects.toThrow('Invalid CSRF token response')

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('propagates HTTP errors without retrying the request', async () => {
    const problem = {
      title: 'Access denied',
      status: 403,
      detail: 'Access to this resource is denied.',
    }

    fetchMock.mockResolvedValue(
      new Response(JSON.stringify(problem), {
        status: 403,
        headers: {
          'Content-Type': 'application/problem+json',
        },
      }),
    )

    const request = fetchCsrfHeaders()

    await expect(request).rejects.toBeInstanceOf(HttpError)
    await expect(request).rejects.toMatchObject({
      status: 403,
      problem,
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('propagates transport failures without retrying the request', async () => {
    const cause = new TypeError('Failed to fetch')

    fetchMock.mockRejectedValue(cause)

    const request = fetchCsrfHeaders()

    await expect(request).rejects.toBeInstanceOf(HttpTransportError)
    await expect(request).rejects.toMatchObject({
      cause,
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('forwards the cancellation signal and preserves the cancellation reason', async () => {
    const controller = new AbortController()

    controller.abort()

    fetchMock.mockRejectedValue(controller.signal.reason)

    await expect(fetchCsrfHeaders(controller.signal)).rejects.toBe(controller.signal.reason)

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0]?.[1]?.signal).toBe(controller.signal)
  })
})
