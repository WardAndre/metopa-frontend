import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { httpJson, httpRequest, httpVoid } from './httpClient'
import { HttpError, HttpResponseError, HttpTransportError } from './httpError'

describe('HTTP client', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe('httpRequest', () => {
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

    it('normalizes transport failures without automatically retrying', async () => {
      const cause = new TypeError('Failed to fetch')

      fetchMock.mockRejectedValue(cause)

      const request = httpRequest('/api/works')

      await expect(request).rejects.toBeInstanceOf(HttpTransportError)
      await expect(request).rejects.toMatchObject({
        name: 'HttpTransportError',
        cause,
      })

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

    it('preserves cancellation failures without normalizing them', async () => {
      const controller = new AbortController()

      controller.abort()

      fetchMock.mockRejectedValue(controller.signal.reason)

      await expect(httpRequest('/api/works', { signal: controller.signal })).rejects.toBe(
        controller.signal.reason,
      )

      expect(fetchMock).toHaveBeenCalledTimes(1)
    })
  })

  describe('httpJson', () => {
    it.each(['application/json', 'application/json; charset=UTF-8', 'application/vnd.metopa+json'])(
      'interprets JSON responses with content type %s',
      async (contentType) => {
        const payload = { username: 'reader' }

        fetchMock.mockResolvedValue(
          new Response(JSON.stringify(payload), {
            status: 200,
            headers: {
              'Content-Type': contentType,
            },
          }),
        )

        await expect(httpJson<{ username: string }>('/api/auth/me')).resolves.toEqual(payload)
      },
    )

    it.each([200, 204])(
      'rejects an empty response when JSON is expected: HTTP %s',
      async (status) => {
        fetchMock.mockResolvedValue(new Response(null, { status }))

        await expect(httpJson('/api/works')).rejects.toMatchObject({
          name: 'HttpResponseError',
          status,
          message: 'Expected a JSON response but received no content',
        })
      },
    )

    it('rejects non-JSON success responses', async () => {
      fetchMock.mockResolvedValue(
        new Response('<html>Unexpected content</html>', {
          status: 200,
          headers: {
            'Content-Type': 'text/html',
          },
        }),
      )

      const request = httpJson('/api/works')

      await expect(request).rejects.toBeInstanceOf(HttpResponseError)
      await expect(request).rejects.toMatchObject({
        status: 200,
        message: 'Expected a JSON response',
      })
    })

    it('normalizes invalid JSON success responses', async () => {
      fetchMock.mockResolvedValue(
        new Response('{invalid-json', {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        }),
      )

      await expect(httpJson('/api/works')).rejects.toMatchObject({
        name: 'HttpResponseError',
        status: 200,
        message: 'Invalid JSON response',
        cause: expect.any(SyntaxError),
      })
    })

    it('preserves Problem Details and the actual HTTP status', async () => {
      const problem = {
        title: 'Authentication required',
        status: 401,
        detail: 'Authentication is required to access this resource.',
      }

      fetchMock.mockResolvedValue(
        new Response(JSON.stringify(problem), {
          status: 403,
          headers: {
            'Content-Type': 'application/problem+json; charset=UTF-8',
          },
        }),
      )

      const request = httpJson('/api/auth/me')

      await expect(request).rejects.toBeInstanceOf(HttpError)
      await expect(request).rejects.toMatchObject({
        name: 'HttpError',
        status: 403,
        problem,
      })
    })

    it.each([
      {
        description: 'an empty body',
        body: null,
        contentType: 'application/problem+json',
      },
      {
        description: 'an HTML body',
        body: '<html>Forbidden</html>',
        contentType: 'text/html',
      },
      {
        description: 'invalid JSON',
        body: '{invalid-json',
        contentType: 'application/problem+json',
      },
      {
        description: 'unrecognized JSON',
        body: '{"unexpected":"value"}',
        contentType: 'application/json',
      },
    ])('preserves HTTP errors with $description', async ({ body, contentType }) => {
      fetchMock.mockResolvedValue(
        new Response(body, {
          status: 403,
          headers: {
            'Content-Type': contentType,
          },
        }),
      )

      await expect(httpJson('/api/admin/example')).rejects.toMatchObject({
        name: 'HttpError',
        status: 403,
        problem: undefined,
      })
    })

    it('normalizes failures while reading successful response bodies', async () => {
      const cause = new TypeError('Failed to read response')
      const response = new Response(null, { status: 200 })

      vi.spyOn(response, 'text').mockRejectedValue(cause)

      fetchMock.mockResolvedValue(response)

      await expect(httpJson('/api/works')).rejects.toMatchObject({
        name: 'HttpResponseError',
        status: 200,
        cause,
      })
    })

    it('preserves the HTTP status when an unsuccessful response body cannot be read', async () => {
      const cause = new TypeError('Failed to read response')
      const response = new Response(null, { status: 503 })

      vi.spyOn(response, 'text').mockRejectedValue(cause)

      fetchMock.mockResolvedValue(response)

      await expect(httpJson('/api/works')).rejects.toMatchObject({
        name: 'HttpError',
        status: 503,
        cause,
      })
    })

    it('preserves cancellation while reading a response body', async () => {
      const controller = new AbortController()
      const reason = new DOMException('Request cancelled', 'AbortError')
      const response = new Response(null, { status: 200 })

      vi.spyOn(response, 'text').mockImplementation(async () => {
        controller.abort(reason)

        throw controller.signal.reason
      })

      fetchMock.mockResolvedValue(response)

      await expect(httpJson('/api/works', { signal: controller.signal })).rejects.toBe(reason)

      expect(controller.signal.aborted).toBe(true)
      expect(controller.signal.reason).toBe(reason)
    })
  })

  describe('httpVoid', () => {
    it.each([200, 204])('accepts successful empty responses: HTTP %s', async (status) => {
      fetchMock.mockResolvedValue(new Response(null, { status }))

      await expect(httpVoid('/api/example', { method: 'POST' })).resolves.toBeUndefined()
    })

    it('rejects unexpected response content', async () => {
      fetchMock.mockResolvedValue(
        new Response('{"unexpected":true}', {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        }),
      )

      await expect(httpVoid('/api/example')).rejects.toMatchObject({
        name: 'HttpResponseError',
        status: 200,
        message: 'Expected an empty HTTP response',
      })
    })
  })
})
