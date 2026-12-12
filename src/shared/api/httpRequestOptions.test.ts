import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { httpJson, httpRequest, httpVoid } from './httpClient'
import { HttpError, HttpResponseError } from './httpError'

describe('HTTP request options', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe('JSON request bodies', () => {
    it('serializes JSON request data and interprets a created response', async () => {
      const payload = {
        title: 'Example work',
        description: 'Example description',
      }

      const created = {
        id: 'example-id',
        ...payload,
      }

      fetchMock.mockResolvedValue(
        new Response(JSON.stringify(created), {
          status: 201,
          headers: {
            'Content-Type': 'application/json',
          },
        }),
      )

      const result = await httpJson<typeof created>('/api/example', {
        method: 'POST',
        json: payload,
      })

      expect(result).toEqual(created)

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/example',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(payload),
          credentials: 'same-origin',
          redirect: 'error',
        }),
      )

      const requestOptions = fetchMock.mock.calls[0]?.[1]
      const headers = new Headers(requestOptions?.headers)

      expect(headers.get('Content-Type')).toBe('application/json')
      expect(headers.get('Accept')).toBe('application/json, application/problem+json')
      expect(requestOptions).not.toHaveProperty('json')
    })

    it('preserves explicitly provided JSON media types and original headers', async () => {
      const headers = new Headers({
        'Content-Type': 'application/merge-patch+json',
        'X-Test': 'custom-value',
      })

      fetchMock.mockResolvedValue(new Response(null, { status: 204 }))

      await httpVoid('/api/example', {
        method: 'PATCH',
        json: {
          title: 'Updated work',
        },
        headers,
      })

      const requestHeaders = new Headers(fetchMock.mock.calls[0]?.[1]?.headers)

      expect(requestHeaders.get('Content-Type')).toBe('application/merge-patch+json')
      expect(requestHeaders.get('X-Test')).toBe('custom-value')
      expect(headers.has('Accept')).toBe(false)
    })

    it('supports null as an explicit JSON value', async () => {
      fetchMock.mockResolvedValue(new Response(null, { status: 200 }))

      await httpRequest('/api/example', {
        method: 'POST',
        json: null,
      })

      expect(fetchMock).toHaveBeenCalledWith(
        '/api/example',
        expect.objectContaining({
          body: 'null',
        }),
      )

      const headers = new Headers(fetchMock.mock.calls[0]?.[1]?.headers)

      expect(headers.get('Content-Type')).toBe('application/json')
    })

    it.each([
      {
        description: 'undefined',
        value: undefined,
      },
      {
        description: 'a function',
        value: () => null,
      },
    ])('rejects unsupported JSON values: $description', async ({ value }) => {
      await expect(
        httpRequest('/api/example', {
          method: 'POST',
          json: value,
        }),
      ).rejects.toThrow('HTTP request JSON data could not be serialized')

      expect(fetchMock).not.toHaveBeenCalled()
    })

    it('rejects requests that provide both body and json', async () => {
      await expect(
        httpRequest('/api/example', {
          method: 'POST',
          body: 'existing body',
          json: {
            title: 'Example work',
          },
        }),
      ).rejects.toThrow('HTTP requests cannot specify both body and json')

      expect(fetchMock).not.toHaveBeenCalled()
    })

    it('preserves serialization failures without treating them as transport errors', async () => {
      const payload: { self?: unknown } = {}

      payload.self = payload

      await expect(
        httpRequest('/api/example', {
          method: 'POST',
          json: payload,
        }),
      ).rejects.toBeInstanceOf(TypeError)

      expect(fetchMock).not.toHaveBeenCalled()
    })
  })

  describe('native request formats and CSRF headers', () => {
    it('preserves URL-encoded login data and dynamic CSRF headers', async () => {
      const body = new URLSearchParams({
        username: 'test-reader',
        password: 'example-test-password',
      })

      const csrf = {
        headerName: 'X-Metopa-Test-CSRF',
        token: 'example-test-token',
      }

      fetchMock.mockResolvedValue(new Response(null, { status: 200 }))

      await expect(
        httpVoid('/api/auth/login', {
          method: 'POST',
          body,
          headers: {
            [csrf.headerName]: csrf.token,
          },
        }),
      ).resolves.toBeUndefined()

      expect(fetchMock).toHaveBeenCalledTimes(1)

      const requestOptions = fetchMock.mock.calls[0]?.[1]
      const headers = new Headers(requestOptions?.headers)

      expect(requestOptions?.method).toBe('POST')
      expect(requestOptions?.body).toBe(body)
      expect(requestOptions?.credentials).toBe('same-origin')
      expect(headers.get(csrf.headerName)).toBe(csrf.token)
      expect(headers.has('Content-Type')).toBe(false)
    })

    it('preserves multipart bodies without overriding the browser-generated content type', async () => {
      const body = new FormData()

      body.append('file', new File(['example content'], 'page.png', { type: 'image/png' }))

      fetchMock.mockResolvedValue(new Response(null, { status: 200 }))

      await httpRequest('/api/example/upload', {
        method: 'POST',
        body,
      })

      expect(fetchMock).toHaveBeenCalledTimes(1)

      const requestOptions = fetchMock.mock.calls[0]?.[1]
      const headers = new Headers(requestOptions?.headers)

      expect(requestOptions?.method).toBe('POST')
      expect(requestOptions?.body).toBe(body)
      expect(headers.has('Content-Type')).toBe(false)
    })
  })

  describe('request cancellation', () => {
    it('forwards the signal and preserves a custom cancellation reason during an active request', async () => {
      const controller = new AbortController()

      const reason = {
        code: 'REQUEST_SUPERSEDED',
      }

      fetchMock.mockImplementation((_input, options) => {
        return new Promise<Response>((_resolve, reject) => {
          const signal = options?.signal

          if (!signal) {
            reject(new Error('Expected an AbortSignal'))

            return
          }

          signal.addEventListener(
            'abort',
            () => {
              reject(signal.reason)
            },
            { once: true },
          )
        })
      })

      const request = httpJson('/api/works', {
        signal: controller.signal,
      })

      const rejection = expect(request).rejects.toBe(reason)

      expect(fetchMock.mock.calls[0]?.[1]?.signal).toBe(controller.signal)
      expect(controller.signal.aborted).toBe(false)

      controller.abort(reason)

      await rejection

      expect(controller.signal.aborted).toBe(true)
      expect(controller.signal.reason).toBe(reason)
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it.each([
      {
        description: 'DOMException',
        error: new DOMException('Request cancelled', 'AbortError'),
      },
      {
        description: 'Error',
        error: Object.assign(new Error('Request cancelled'), {
          name: 'AbortError',
        }),
      },
    ])('preserves $description cancellation without an explicit signal', async ({ error }) => {
      fetchMock.mockRejectedValue(error)

      await expect(httpRequest('/api/works')).rejects.toBe(error)

      expect(fetchMock).toHaveBeenCalledTimes(1)
    })
  })

  describe('additional response contracts', () => {
    it('rejects JSON success responses without a content type', async () => {
      const response = new Response('{"username":"reader"}', {
        status: 200,
      })

      response.headers.delete('Content-Type')

      fetchMock.mockResolvedValue(response)

      const request = httpJson('/api/auth/me')

      await expect(request).rejects.toBeInstanceOf(HttpResponseError)
      await expect(request).rejects.toMatchObject({
        status: 200,
        message: 'Expected a JSON response',
      })
    })

    it('preserves HTTP errors without a content type', async () => {
      const response = new Response('Unexpected error content', {
        status: 500,
      })

      response.headers.delete('Content-Type')

      fetchMock.mockResolvedValue(response)

      await expect(httpJson('/api/works')).rejects.toMatchObject({
        name: 'HttpError',
        status: 500,
        problem: undefined,
      })
    })

    it('preserves HTTP errors in void operations without retrying the request', async () => {
      const problem = {
        title: 'Access denied',
        status: 403,
        detail: 'Access to this resource is not permitted.',
      }

      fetchMock.mockResolvedValue(
        new Response(JSON.stringify(problem), {
          status: 403,
          headers: {
            'Content-Type': 'application/problem+json',
          },
        }),
      )

      const request = httpVoid('/api/auth/logout', {
        method: 'POST',
      })

      await expect(request).rejects.toBeInstanceOf(HttpError)
      await expect(request).rejects.toMatchObject({
        status: 403,
        problem,
      })

      expect(fetchMock).toHaveBeenCalledTimes(1)
    })
  })
})
