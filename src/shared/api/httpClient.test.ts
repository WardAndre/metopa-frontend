import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { httpRequest } from './httpClient'

describe('httpRequest', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('executes a request with the default HTTP configuration', async () => {
    const response = new Response(null, { status: 200 })

    fetchMock.mockResolvedValue(response)

    const result = await httpRequest('/api/works')

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/works',
      expect.objectContaining({
        method: 'GET',
        credentials: 'same-origin',
        redirect: 'error',
      }),
    )

    const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers)

    expect(headers.get('Accept')).toBe('application/json, application/problem+json')
    expect(headers.has('Content-Type')).toBe(false)
    expect(result).toBe(response)
  })

  it('preserves request methods, bodies, headers and query parameters', async () => {
    const response = new Response(null, { status: 200 })
    const headers = new Headers({
      'Content-Type': 'text/plain',
      'X-Test': 'custom-value',
    })

    fetchMock.mockResolvedValue(response)

    await httpRequest('/api/example?page=0&size=20', {
      method: 'POST',
      body: 'example content',
      headers,
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/example?page=0&size=20',
      expect.objectContaining({
        method: 'POST',
        body: 'example content',
        credentials: 'same-origin',
        redirect: 'error',
      }),
    )

    const requestHeaders = new Headers(fetchMock.mock.calls[0]?.[1]?.headers)

    expect(requestHeaders.get('Content-Type')).toBe('text/plain')
    expect(requestHeaders.get('X-Test')).toBe('custom-value')
    expect(requestHeaders.get('Accept')).toBe('application/json, application/problem+json')

    expect(headers.has('Accept')).toBe(false)
  })

  it('preserves an explicitly provided Accept header', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 200 }))

    await httpRequest('/api/example', {
      headers: {
        Accept: 'text/plain',
      },
    })

    const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers)

    expect(headers.get('Accept')).toBe('text/plain')
  })

  it('returns unsuccessful HTTP responses without interpreting them', async () => {
    const response = new Response(null, { status: 401 })

    fetchMock.mockResolvedValue(response)

    const result = await httpRequest('/api/auth/me')

    expect(result).toBe(response)
    expect(result.status).toBe(401)
    expect(result.ok).toBe(false)
  })

  it('propagates request failures without automatically retrying', async () => {
    const error = new TypeError('Failed to fetch')

    fetchMock.mockRejectedValue(error)

    await expect(httpRequest('/api/works')).rejects.toBe(error)

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it.each([
    '/works',
    'https://example.com/api/works',
    '//example.com/api/works',
    '/api/../login',
    '/api/%2e%2e/login',
  ])('rejects paths outside the API boundary: %s', async (path) => {
    await expect(httpRequest(path)).rejects.toBeInstanceOf(TypeError)

    expect(fetchMock).not.toHaveBeenCalled()
  })
})
